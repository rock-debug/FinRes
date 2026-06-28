import { graph } from '@/lib/agents/graph';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const companyName = searchParams.get('companyName') || '';
  const ticker = searchParams.get('ticker');
  const isPublic = searchParams.get('isPublic');
  const exchange = searchParams.get('exchange');
  const analysisScope = searchParams.get('analysisScope') || 'full';
  const selectedSegments = searchParams.get('selectedSegments');

  console.log(`[Research Route] Starting research stream for "${companyName}"...`);

  const encoder = new TextEncoder();

  // Create a ReadableStream for Server-Sent Events (SSE)
  const stream = new ReadableStream({
    async start(controller) {
      const sendEvent = (event, data) => {
        try {
          controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`));
        } catch (e) {
          console.warn("[Research Route] Error sending stream packet (client likely disconnected):", e);
        }
      };

      // Set initial input state for the LangGraph
      const initialState = {
        companyName: companyName,
        companyTicker: ticker === 'null' || !ticker ? null : ticker,
        isPublicCompany: isPublic === 'true',
        exchange: exchange === 'null' || !exchange ? null : exchange,
        analysisScope: analysisScope,
        selectedSegments: selectedSegments ? selectedSegments.split(',') : null,
        sources: [],
        errors: [],
        completedAgents: []
      };

      try {
        console.log("[Research Route] Running LangGraph stream...");
        
        // Run the compiled graph in stream mode
        const graphStream = await graph.stream(initialState, { streamMode: "updates" });
        
        let collectedSources = [];

        for await (const chunk of graphStream) {
          const nodeName = Object.keys(chunk)[0];
          const nodeOutput = chunk[nodeName];

          console.log(`[Research Route] Node completed: "${nodeName}"`);

          if (nodeOutput.sources) {
            collectedSources = [...collectedSources, ...nodeOutput.sources];
          }

          // Route the node output to the client via appropriate SSE events
          if (nodeName === 'financial_analyst') {
            sendEvent('pillar_update', {
              agent: 'financial_analyst',
              report: nodeOutput.financialReport,
              sources: nodeOutput.sources || []
            });
          } else if (nodeName === 'market_analyst') {
            sendEvent('pillar_update', {
              agent: 'market_analyst',
              report: nodeOutput.marketReport,
              sources: nodeOutput.sources || []
            });
          } else if (nodeName === 'qualitative_analyst') {
            sendEvent('pillar_update', {
              agent: 'qualitative_analyst',
              report: nodeOutput.qualitativeReport,
              sources: nodeOutput.sources || []
            });
          } else if (nodeName === 'devils_advocate') {
            sendEvent('devils_advocate', {
              agent: 'devils_advocate',
              report: nodeOutput.devilsAdvocateReport
            });
          } else if (nodeName === 'cio_synthesizer') {
            sendEvent('verdict', {
              agent: 'cio_synthesizer',
              report: nodeOutput.finalVerdict,
              pillarScores: nodeOutput.pillarScores,
              groundingCheck: nodeOutput.groundingCheck
            });
          }
        }

        // Send completion message
        console.log("[Research Route] LangGraph stream finished successfully.");
        sendEvent('complete', {
          status: 'done',
          allSources: collectedSources
        });
        
        controller.close();
      } catch (error) {
        console.error("[Research Route] LangGraph execution failed:", error);
        sendEvent('error', {
          message: error.message || "An error occurred during the research analysis."
        });
        controller.close();
      }
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
    }
  });
}

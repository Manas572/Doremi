import "./eve4.mjs";
const STABLE_ID_BASE = "eve";
const workflowEntryReference = { workflowId: `workflow//${STABLE_ID_BASE}//workflowEntry` };
const sessionTimeoutWorkflowReference = { workflowId: `workflow//${STABLE_ID_BASE}//sessionTimeoutWorkflow` };
const workflowToolRunWorkflowReference = { workflowId: `workflow//${STABLE_ID_BASE}//workflowToolRunWorkflow` };
const subscriptionWorkflowReference = { workflowId: `workflow//${STABLE_ID_BASE}//subscriptionWorkflow` };
const subscriptionDeliveryWorkflowReference = { workflowId: `workflow//${STABLE_ID_BASE}//subscriptionDeliveryWorkflow` };
const subscriptionKeyWorkflowReference = { workflowId: `workflow//${STABLE_ID_BASE}//subscriptionKeyWorkflow` };
export { sessionTimeoutWorkflowReference, subscriptionDeliveryWorkflowReference, subscriptionKeyWorkflowReference, subscriptionWorkflowReference, workflowEntryReference, workflowToolRunWorkflowReference };

export type WebhookEvent = PaymentCreatedEvent | PaymentCheckoutEvent | PaymentRetryEvent | PaymentCardCapturedEvent | PaymentAchPayoutAcceptedEvent | PaymentCardDeclinedEvent | PaymentCard3DSCanceledEvent | PaymentSettledEvent | PaymentReceivedEvent | PaymentReconciledEvent | PaymentRefundInitiatedEvent | PaymentRefundSettledEvent | PaymentRefundFailedEvent | PaymentDisputeChargebackCreatedEvent | PaymentDisputeInquiryCreatedEvent | PaymentDisputeResponseDueChangedEvent | PaymentDisputeInquiryEvidenceSubmittedEvent | PaymentDisputeInquiryClosedEvent | PaymentDisputeInquiryEscalatedEvent | PaymentDisputeChargebackEvidenceSubmittedEvent | PaymentDisputeChargebackAcceptedEvent | PaymentDisputeChargebackLostEvent | PaymentDisputeChargebackWonEvent | PaymentDisputeChargebackRefundedEvent | PaymentRouteCreatedEvent | PaymentRouteActivatedEvent | PaymentRouteFailedEvent;
export interface PaymentCreatedEvent {
    id: string;
    type: "payment.created";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            ledgerEntry: {
                id: string;
            } | null;
        };
    };
}
export interface PaymentCheckoutEvent {
    id: string;
    type: "payment.checkout";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            attempt: {
                id: string;
            };
            ledgerEntry: {
                id: string;
            } | null;
        };
    };
}
export interface PaymentRetryEvent {
    id: string;
    type: "payment.retry";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            attempt: {
                id: string;
            };
            ledgerEntry: {
                id: string;
            } | null;
        };
    };
}
export interface PaymentCardCapturedEvent {
    id: string;
    type: "payment.card_captured";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            attempt: {
                id: string;
            };
        };
    };
}
export interface PaymentAchPayoutAcceptedEvent {
    id: string;
    type: "payment.ach_payout_accepted";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            attempt: {
                id: string;
            };
        };
    };
}
export interface PaymentCardDeclinedEvent {
    id: string;
    type: "payment.card_declined";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            attempt: {
                id: string;
            };
            ledgerEntry: {
                id: string;
            } | null;
        };
    };
}
export interface PaymentCard3DSCanceledEvent {
    id: string;
    type: "payment.card_3ds_canceled";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            attempt: {
                id: string;
            };
            ledgerEntry: {
                id: string;
            } | null;
        };
    };
}
export interface PaymentSettledEvent {
    id: string;
    type: "payment.settled";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        paymentRoute?: {
            id: string;
            ik: string;
        };
        event: {
            occurredAt: string;
            ledgerEntry: {
                id: string;
            } | null;
        };
    };
}
export interface PaymentReceivedEvent {
    id: string;
    type: "payment.received";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        paymentRoute: {
            id: string;
            ik: string;
        };
        event: {
            occurredAt: string;
        };
    };
}
export interface PaymentReconciledEvent {
    id: string;
    type: "payment.reconciled";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        paymentRoute: {
            id: string;
            ik: string;
        };
        event: {
            occurredAt: string;
            reversedLedgerEntry: {
                id: string;
            };
            reversingLedgerEntry: {
                id: string;
            };
            newLedgerEntry: {
                id: string;
            };
        };
    };
}
export interface PaymentRefundInitiatedEvent {
    id: string;
    type: "payment.refund_initiated";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            refund: {
                id: string;
                ik: string;
            };
            ledgerEntry: {
                id: string;
            };
        };
    };
}
export interface PaymentRefundSettledEvent {
    id: string;
    type: "payment.refund_settled";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            refund: {
                id: string;
                ik: string;
            };
        };
    };
}
export interface PaymentRefundFailedEvent {
    id: string;
    type: "payment.refund_failed";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            refund: {
                id: string;
                ik: string;
            };
            ledgerEntry: {
                id: string;
            };
        };
    };
}
export interface PaymentDisputeChargebackCreatedEvent {
    id: string;
    type: "payment.dispute_chargeback_created";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            dispute: {
                id: string;
            };
            ledgerEntry: {
                id: string;
            };
        };
    };
}
export interface PaymentDisputeInquiryCreatedEvent {
    id: string;
    type: "payment.dispute_inquiry_created";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            dispute: {
                id: string;
            };
        };
    };
}
export interface PaymentDisputeResponseDueChangedEvent {
    id: string;
    type: "payment.dispute_response_due_changed";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            dispute: {
                id: string;
            };
        };
    };
}
export interface PaymentDisputeInquiryEvidenceSubmittedEvent {
    id: string;
    type: "payment.dispute_inquiry_evidence_submitted";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            dispute: {
                id: string;
            };
        };
    };
}
export interface PaymentDisputeInquiryClosedEvent {
    id: string;
    type: "payment.dispute_inquiry_closed";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            dispute: {
                id: string;
            };
        };
    };
}
export interface PaymentDisputeInquiryEscalatedEvent {
    id: string;
    type: "payment.dispute_inquiry_escalated";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            dispute: {
                id: string;
            };
            ledgerEntry: {
                id: string;
            };
        };
    };
}
export interface PaymentDisputeChargebackEvidenceSubmittedEvent {
    id: string;
    type: "payment.dispute_chargeback_evidence_submitted";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            dispute: {
                id: string;
            };
            ledgerEntry: {
                id: string;
            };
        };
    };
}
export interface PaymentDisputeChargebackAcceptedEvent {
    id: string;
    type: "payment.dispute_chargeback_accepted";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            dispute: {
                id: string;
            };
        };
    };
}
export interface PaymentDisputeChargebackLostEvent {
    id: string;
    type: "payment.dispute_chargeback_lost";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            dispute: {
                id: string;
            };
        };
    };
}
export interface PaymentDisputeChargebackWonEvent {
    id: string;
    type: "payment.dispute_chargeback_won";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            dispute: {
                id: string;
            };
            ledgerEntry: {
                id: string;
            };
        };
    };
}
export interface PaymentDisputeChargebackRefundedEvent {
    id: string;
    type: "payment.dispute_chargeback_refunded";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        payment: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
            dispute: {
                id: string;
            };
            ledgerEntry: {
                id: string;
            };
        };
    };
}
export interface PaymentRouteCreatedEvent {
    id: string;
    type: "payment_route.created";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        paymentRoute: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
        };
    };
}
export interface PaymentRouteActivatedEvent {
    id: string;
    type: "payment_route.activated";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        paymentRoute: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
        };
    };
}
export interface PaymentRouteFailedEvent {
    id: string;
    type: "payment_route.failed";
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
        paymentRoute: {
            id: string;
            ik: string;
        };
        ledger: {
            id: string;
            ik: string;
        };
        schema: {
            key: string;
        };
        event: {
            occurredAt: string;
        };
    };
}
export interface UnknownWebhookEvent {
    id: string;
    type: string;
    occurredAt: string;
    data: {
        workspace: {
            id: string;
        };
    };
}
//# sourceMappingURL=webhooks.d.ts.map
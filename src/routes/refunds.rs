use serde::Deserialize;

use crate::money::{Cents, ParseAmountError};

#[derive(Deserialize)]
#[serde(untagged)]
pub enum AmountInput {
    Text(String),
    Number(f64),
}

#[derive(Deserialize)]
pub struct RefundRequest {
    pub payment_id: String,
    pub amount: AmountInput,
}

pub fn refund_amount(req: &RefundRequest) -> Result<Cents, ParseAmountError> {
    match &req.amount {
        AmountInput::Text(s) => Cents::parse(s),
        AmountInput::Number(n) => Cents::from_f64(*n),
    }
}

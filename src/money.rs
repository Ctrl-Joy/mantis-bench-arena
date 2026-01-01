use std::fmt;

/// An amount of money in integer cents.
#[derive(Clone, Copy, Debug, PartialEq, Eq, PartialOrd, Ord)]
pub struct Cents(pub i64);

#[derive(Debug, PartialEq, Eq)]
pub struct ParseAmountError;

impl Cents {
    /// Parse a non-negative "12.34" or "12" into cents. At most two decimal places.
    pub fn parse(s: &str) -> Result<Self, ParseAmountError> {
        let s = s.trim();
        let (whole, frac) = s.split_once('.').unwrap_or((s, ""));
        let digits = |part: &str| part.bytes().all(|b| b.is_ascii_digit());
        if whole.is_empty() || !digits(whole) || !digits(frac) || frac.len() > 2 {
            return Err(ParseAmountError);
        }
        let whole: i64 = whole.parse().map_err(|_| ParseAmountError)?;
        let frac: i64 = format!("{frac:0<2}").parse().map_err(|_| ParseAmountError)?;
        whole
            .checked_mul(100)
            .and_then(|w| w.checked_add(frac))
            .map(Cents)
            .ok_or(ParseAmountError)
    }

    /// Convert a non-negative amount in major units (e.g. 12.34) to cents.
    pub fn from_f64(amount: f64) -> Result<Self, ParseAmountError> {
        if !amount.is_finite() || amount < 0.0 || amount > 1e12 {
            return Err(ParseAmountError);
        }
        Ok(Cents((amount * 100.0) as i64))
    }
}

impl fmt::Display for Cents {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{}.{:02}", self.0 / 100, self.0 % 100)
    }
}

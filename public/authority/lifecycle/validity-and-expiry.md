# Validity and expiry

Evaluate not-before and expiry bounds at an explicit observation time.

## Model

Validity is a closed interval committed into authority. Verification receives observation time as explicit context and never borrows an ambient clock without the caller choosing it.

## What remains true

Children may shorten but never extend their parent's window. Retained evidence records the time used for the decision.

## Where it fails closed

Before-not-before, after-expiry, missing time, invalid intervals, and child windows outside the parent deny deterministically.

## Continue

Combine time with status only when current lifecycle state is required.

_Page identity: auths.page.authority.lifecycle.validity/1 · Contract digest: 8817d78d2db3c8640f227ca1237b0b53fd8d991515d5c9b2def14319a85b5b90_


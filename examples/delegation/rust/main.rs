let child = auths_author::plan_child_grant(parent.statement(), narrower_request)?;
assert!(child.diff().removed_permissions() > 0);

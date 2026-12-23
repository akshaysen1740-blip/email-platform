#!/usr/bin/env bash
set -e
export AWS_ENDPOINT_URL=http://localhost:4566
export AWS_ACCESS_KEY_ID=test
export AWS_SECRET_ACCESS_KEY=test
export AWS_DEFAULT_REGION=us-east-1

aws s3api head-bucket --bucket email-payloads 2>/dev/null \
  || aws s3 mb s3://email-payloads

echo "Local AWS resources ready"
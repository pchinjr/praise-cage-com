#!/usr/bin/env node
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const profile = process.argv[2] || "AdministratorAccess-837132623653";

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: "inherit", ...options });
  if (result.error) throw result.error;
  return result.status ?? 1;
}

const loginStatus = run("aws", ["sso", "login", "--profile", profile]);
if (loginStatus !== 0) process.exit(loginStatus);

let credentials;
try {
  credentials = JSON.parse(execFileSync("aws", [
    "configure", "export-credentials", "--profile", profile, "--format", "process",
  ], { encoding: "utf8" }));
} catch (error) {
  console.error("Could not export temporary AWS SSO credentials.");
  process.exit(error.status || 1);
}

let region = "us-east-1";
try {
  region = execFileSync("aws", ["configure", "get", "region", "--profile", profile], {
    encoding: "utf8",
  }).trim() || region;
} catch {
  // The app.arc manifest sets the deployment region when the profile has no region.
}

const tempDirectory = mkdtempSync(join(tmpdir(), "praise-cage-aws-"));
const credentialsPath = join(tempDirectory, "credentials");
try {
  writeFileSync(credentialsPath, [
    "[default]",
    `aws_access_key_id = ${credentials.AccessKeyId}`,
    `aws_secret_access_key = ${credentials.SecretAccessKey}`,
    `aws_session_token = ${credentials.SessionToken}`,
    "",
  ].join("\n"), { mode: 0o600 });

  const environment = {
    ...process.env,
    AWS_PROFILE: "default",
    AWS_SHARED_CREDENTIALS_FILE: credentialsPath,
    AWS_DEFAULT_REGION: region,
  };
  process.exitCode = run("npx", ["arc", "deploy", "--production"], { env: environment });
} finally {
  rmSync(tempDirectory, { recursive: true, force: true });
}

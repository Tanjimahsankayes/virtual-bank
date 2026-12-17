let isSessionBootstrapComplete = false;
let resolveSessionBootstrap;

const sessionBootstrapComplete = new Promise((resolve) => {
  resolveSessionBootstrap = resolve;
});

export function waitForSessionBootstrap() {
  return isSessionBootstrapComplete
    ? Promise.resolve()
    : sessionBootstrapComplete;
}

export function completeSessionBootstrap() {
  if (isSessionBootstrapComplete) return;
  isSessionBootstrapComplete = true;
  resolveSessionBootstrap();
}

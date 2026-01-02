self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) =>
  event.waitUntil(self.clients.claim())
);

self.addEventListener("message", (event) => {
  if (event.data?.type === "DELETE_USER") {
    event.waitUntil(
      (async () => {
        await self.registration.showNotification(
          "User deleted",
          {
            body: "The simulated user deletion completed!",
          }
        );
      })()
    );
  }
  else if (event.data?.type === "START_TIMER") {
    const { delay, title, options } = event.data;

    event.waitUntil(
      (async () => {
        await new Promise((resolve) => setTimeout(resolve, delay));

        await self.registration.showNotification(
          "Timer finished",
          {
            body: `Your timer has finished!`,
            ...options,
          }
        );
      })()
    );
  }
});
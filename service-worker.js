
const CACHE_NAME = "medireminder-v1";

self.addEventListener("install", function (event) {
    self.skipWaiting();
});

self.addEventListener("activate", function (event) {
    event.waitUntil(self.clients.claim());
});

self.addEventListener("push", function (event) {
    let data = {};

    if (event.data) {
        data = event.data.json();
    }

    const title = data.title || "Medicine Reminder";

    const options = {
        body: data.body || "It's time to take your medicine.",
        icon: "icon.png",
        badge: "icon.png",
        data: {
            url: data.url || "./dashboard.html"
        }
    };

    event.waitUntil(
        self.registration.showNotification(title, options)
    );
});

self.addEventListener("notificationclick", function (event) {
    event.notification.close();

    event.waitUntil(
        clients.openWindow(
            event.notification.data.url || "./dashboard.html"
        )
    );
});

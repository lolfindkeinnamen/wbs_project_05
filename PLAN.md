FR007 	Configure the app's route tree with React Router in Declarative Mode, including its layouts and outlets.
FR008 	Use React state and effects in the protected feature work below.
FR009 	Store and retrieve the authentication token in localStorage.
FR010 	Run the provided Events API locally, preferably at http://localhost:3001.
FR011 	Fetch the events for the home page, show failures, and display the results as chronological cards.
FR012 	Make each event card navigate to /events/:id through React Router.
FR013 	Read the route ID, fetch that event on the details page, and show failures to the user.
FR014 	Register a user, show success or failure, and navigate to Sign-In after success.
FR015 	Sign a user in, show success or failure, store the returned token, and navigate home.
FR016 	Guard authenticated routes with a protected layout and redirect signed-out users to Sign-In.
FR017 	Let a signed-in user create an event through an authenticated request and show the result.
FR018 	Attach the stored token to every request that needs authentication.
FR019 	Give users clear feedback for API, network, authentication, and missing-resource errors.
FR020 	Keep the interface usable on mobile and desktop.
FR021 	Build the frontend and deploy the static output to Render.
FR022 	Editing Events: Load an event into a prefilled form, save edits, and show the updated event.
FR023 	Fetch: Cancel or ignore stale requests so fast navigation never shows the wrong event details.
FR024 	Layout: Show the signed-in user in the shared header and pass that user to nested pages.
FR025 	Pagination: Let users move through every page of events with previous and next controls.
FR026 	Create Event User Feedback: Show when event creation is in progress and disable submission until it finishes.
FR027 	Signed in users can delete events: Confirm and delete an event, then return to an event list that no longer shows it.
FR028 	404 page: Show a clear Not Found page for unknown app URLs and missing events.
FR029 	Logout: Let users sign out from the shared header, clear their session, and leave protected pages.


Lennart - lennart.dmoch@gmail.com
Frank - fraendk@hotmail.com
Daniel - danielciekalski@gmail.com
Dustin - dustin.jabs98@icloud.com#

Routing und Layout – Gemeinsamer Header und Routen, die erstmal Platzhalterseiten anzeigen. Später zeigt der Header den angemeldeten Nutzer an, und das Layout gibt die Nutzerdaten per Outlet Context an die Unterseiten weiter. (Frank)
Startseite und Detailseite – Events aus der API laden, als Karten anzeigen und jede Karte mit der passenden Detailseite verlinken. (Daniel)
Anmeldung und Zugriffsschutz – Registrierung und Login einbauen, den Token speichern und nicht angemeldete Nutzer von geschützten Seiten zum Login weiterleiten. (Lennart)
Event-Verwaltung – Erst das Formular zum Erstellen eines Events bauen, danach Bearbeiten und Löschen ergänzen. (Dustin)

localStorageAuthToken Beispiel: 'authToken:"lks54ah4jwt4983320hf238t784356454"'

POST
{
  "title": "Event Title",
  "description": "Some Description for the Event",
  "date": "2026-12-07T08:50:46.233Z",
  "location": "Schloßbezirk 10, 76131 Karlsruhe",
  "latitude": 8.404746955649602,
  "longitude": 49.01438194665317
}
RESPONSE
{
  "id": 1,
  "title": "Event Title",
  "description": "Some Description for the Event",
  "date": "2026-12-07T08:51:51.981Z",
  "location": "Schloßbezirk 10, 76131 Karlsruhe",
  "latitude": 8.404746955649602,
  "longitude": 49.01438194665317,
  "organizerId": 1,
  "createdAt": "2026-12-07T08:51:51.981Z",
  "updatedAt": "2026-12-07T08:51:51.981Z"
}
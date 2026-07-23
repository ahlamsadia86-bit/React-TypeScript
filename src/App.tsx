import {
  M3Button,
  M3Card,
  M3Provider,
  M3Typography,
} from "m3r";

function App() {
  return (
    <M3Provider color="#6750A4" mode="light">
      <main style={{ padding: "32px" }}>
        <M3Card
          variant="elevated"
          style={{
            maxWidth: "500px",
            padding: "24px",
          }}
        >
          <M3Typography variant="headlineLarge" component="h1">
            NFC Profile
          </M3Typography>

          <M3Typography
            variant="bodyLarge"
            component="p"
            style={{ marginTop: "12px", marginBottom: "20px" }}
          >
            Material 3 library test
          </M3Typography>

          <M3Button
            variant="filled"
            size="medium"
            onClick={() => alert("M3 button works")}
          >
            Test Button
          </M3Button>
        </M3Card>
      </main>
    </M3Provider>
  );
}

export default App;

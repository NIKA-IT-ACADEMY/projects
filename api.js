const API_KEY = "902f919d-1538-4cdd-a53a-baacd14f801d";

export async function getData(url) {
  try {
    const resp = await fetch(url, {
      method: "GET",
      headers: {
        "X-STEP-KEY": API_KEY,
        "Content-Type": "application/json",
      },
    });

    if (!resp.ok) {
      throw new Error(`შეცდომა: ${resp.status}`);
    }

    return resp.json();
  } catch (error) {
    console.log("დაფიქსირდა შეცდომა getData ფუნქციაში", error);
  }
}

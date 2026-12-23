const API_KEY = "1fc695d5-8f7c-4b76-808c-ed1e5e06c1ad";

export async function getData(url) {
  try {
    const resp = await fetch(url, {
      method: "GET",
      headers: {
        "X-STEP-KEY": API_KEY,
        "Content-Type": "application/json",
      },
    });

    console.log(resp);

    if (!resp.ok) {
      throw new Error(`შეცდომა: ${resp.status}`);
    }

    return resp.json();
  } catch (error) {
    console.log("დაფიქსირდა შეცდომა getData ფუნქციაში", error);
  }
}

const API_KEY = "412a974b-8151-4485-98cf-b4f33289da6c";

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

export async function postData(url, userData) {
  const resp = await fetch(url, {
    method: "POST",
    headers: {
      "X-STEP-KEY": API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  if (!resp.ok) {
    throw new Error(`შეცდომა: ${resp.status}`);
  }

  return resp.json();
}

export async function putData(url, userData) {
  const resp = await fetch(url, {
    method: "PUT",
    headers: {
      "X-STEP-KEY": API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  if (!resp.ok) {
    throw new Error(`შეცდომა: ${resp.status}`);
  }

  return resp.json();
}

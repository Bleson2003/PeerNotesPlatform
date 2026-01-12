async function uploadNote() {
  try {
    const fileInput = document.getElementById("file");

    if (!fileInput.files.length) {
      alert("Please select a file");
      return;
    }

    const data = new FormData();
    data.append("title", document.getElementById("title").value);
    data.append("subject", document.getElementById("subject").value);
    data.append("unit", document.getElementById("unit").value);
    data.append("uploadedBy", document.getElementById("name").value);
    data.append("file", fileInput.files[0]);

    const res = await fetch("/api/notes/upload", {
      method: "POST",
      body: data
    });

    console.log("Response status:", res.status);
    console.log("Response headers:", res.headers.get("content-type"));
    
    const text = await res.text();
    console.log("Raw response:", text.substring(0, 200));

    let result;
    try {
      result = JSON.parse(text);
    } catch (e) {
      console.error("Failed to parse JSON:", text);
      alert("Server returned invalid response: " + text.substring(0, 100));
      return;
    }

    if (!res.ok) {
      alert(result.error || "Upload failed");
      return;
    }

    alert(result.message || "Upload successful");
  } catch (err) {
    console.error("Upload error:", err);
    alert("Error: " + err.message);
  }
}

async function loadNotes() {
  const res = await fetch("/api/notes");
  const notes = await res.json();

  const container = document.getElementById("notes");
  container.innerHTML = "";

  if (notes.length === 0) {
    container.innerHTML = "No approved notes yet";
    return;
  }

  notes.forEach(note => {
    container.innerHTML += `
      <p>
        <b>${note.title}</b> (${note.subject} - ${note.unit})<br>
        Uploaded by ${note.uploadedBy}<br>
        <a href="/uploads/${note.filePath}" download>Download</a>
      </p>
      <hr>
    `;
  });
}

loadNotes();

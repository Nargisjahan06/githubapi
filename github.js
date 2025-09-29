async function fetchUser() {
  const username = document.getElementById("username").value;
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = "Loading...";

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) {
      resultDiv.innerHTML = `<p id="error">User Not Found</p>`;
      return;
    }

    const data = await response.json();

    resultDiv.innerHTML = `
      <div class="card">
        <img src="${data.avatar_url}" alt="Profile Picture">
        <h3>${data.name || "No Name"}</h3>
        <p>${data.bio || "No Bio Available"}</p>
        <p><strong>Total Repos:</strong> ${data.public_repos}</p>
        <p><a href="${data.html_url}" target="_blank" style="color:#ffdd57; text-decoration:none; font-weight:bold;">
          Visit GitHub Profile
        </a></p>
      </div>
    `;
  } catch (error) {
    resultDiv.innerHTML = `<p id="error">Error fetching data</p>`;
  }
}


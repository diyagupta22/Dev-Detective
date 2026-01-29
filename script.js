  async function getTotalStars(username) {
  const res = await fetch(`https://api.github.com/users/${username}/repos`);
  const repos = await res.json();

  let totalStars = 0;
  repos.forEach(repo => {
    totalStars += repo.stargazers_count;
  });

  return totalStars;
}

async function searchUser() {

  const username = document.getElementById("username").value;
  const output = document.getElementById("output");

  if(username === "") {
    output.innerHTML = "Please enter a username 😑";
    return;
  }

  output.innerHTML = "Loading... ⏳";

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    if(response.status === 404) {
      output.innerHTML = "User Not Found ❌";
      return;
    }

    const data = await response.json();

    const reposResponse = await fetch(data.repos_url);
    const reposData = await reposResponse.json();

    let repoHTML = "<h3>Top 5 Repositories</h3>";

    reposData.slice(0,5).forEach(repo => {
      repoHTML += `
        <p>
          <a href="${repo.html_url}" target="_blank">
            ${repo.name}
          </a>
        </p>
      `;
    });

    output.innerHTML = `
      <img src="${data.avatar_url}" width="120"><br><br>
      <b>Name:</b> ${data.name} <br>
      <b>Bio:</b> ${data.bio} <br>
      <b>Joined:</b> ${new Date(data.created_at).toDateString()} <br><br>
      <a href="${data.html_url}" target="_blank">Visit Profile</a>
      <br><br>
      ${repoHTML}
    `;

  } catch(error) {
    output.innerHTML = "Something went wrong ⚠️";
  }
}

async function battle() {

  const user1 = document.getElementById("user1").value;
  const user2 = document.getElementById("user2").value;
  const result = document.getElementById("battleResult");

  if(user1 === "" || user2 === "") {
    result.innerHTML = "Dono usernames daalo ⚠️";
    return;
  }

  result.innerHTML = "Stars count ho rahe hain... ⭐";

  const stars1 = await getTotalStars(user1);
  const stars2 = await getTotalStars(user2);

  if(stars1 > stars2) {
    result.innerHTML = `
      <div class="winner">🟢 ${user1} is Winner (⭐ ${stars1})</div>
      <div class="loser">🔴 ${user2} is Loser (⭐ ${stars2})</div>
    `;
  } else {
    result.innerHTML = `
      <div class="winner">🟢 ${user2} is Winner (⭐ ${stars2})</div>
      <div class="loser">🔴 ${user1} is Loser (⭐ ${stars1})</div>
    `;
  }
}
//end of script.js
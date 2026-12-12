const searchForm = document.getElementById("search-form");
const usernameInput = document.getElementById("username-input");
const statusMessage = document.getElementById("status-message");
const resultArea = document.getElementById("result-area");

async function fetchGitHubUser(username) {
  statusMessage.textContent = "検索中...";
  resultArea.innerHTML = "";

  try {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);

    if (!response.ok) {
      if (response.status === 404) {
        statusMessage.textContent = "該当するGitHubユーザーが見つかりませんでした。";
      } else {
        statusMessage.textContent = `エラーが発生しました（ステータス: ${response.status}）。`;
      }
      return;
    }

    const user = await response.json();
    statusMessage.textContent = "";

    const displayName = user.name ? user.name : user.login;
    const bioText = user.bio ? user.bio : "自己紹介はありません。";

    resultArea.innerHTML = `
      <div>
        <img src="${user.avatar_url}" alt="${user.login}のアバター" width="100" height="100">
        <h3>${displayName} (@${user.login})</h3>
        <p>${bioText}</p>
        <ul>
          <li>公開リポジトリ数: ${user.public_repos}</li>
          <li>フォロワー数: ${user.followers}</li>
          <li>フォロー中: ${user.following}</li>
        </ul>
        <p><a href="${user.html_url}" target="_blank" rel="noopener noreferrer">GitHubプロフィールを開く</a></p>
      </div>
    `;
  } catch (error) {
    statusMessage.textContent = "通信エラーが発生しました。時間をおいて再度お試しください。";
  }
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = usernameInput.value.trim();

  if (!username) {
    statusMessage.textContent = "GitHubユーザー名を入力してください。";
    return;
  }

  fetchGitHubUser(username);
});
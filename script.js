let votes = {
  Alice: 0,
  Bob: 0,
  Charlie: 0
};

let hasVoted = false;

function vote(candidate) {
  if (hasVoted) {
    alert("You have already voted!");
    return;
  }

  votes[candidate]++;
  document.getElementById(candidate).textContent = votes[candidate];
  hasVoted = true;
}

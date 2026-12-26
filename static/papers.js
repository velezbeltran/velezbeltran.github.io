// The unfiltered publication list works without JavaScript.
const filters = document.querySelector(".filters");
const search = filters.querySelector("input");
const topic = filters.querySelector("select");
const clearFilters = filters.querySelector("button");
const statusLine = document.querySelector(".results [role=status]");
const normalize = str => str.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const papers = Array.from(document.querySelectorAll(".paper"), article => ({
  article,
  topics: article.dataset.topics.split("|"),
  text: normalize(article.textContent + " " + article.dataset.topics + " " + article.dataset.authors)
}));

function filterPapers() {
  const words = normalize(search.value).trim().split(/\s+/);
  let count = 0;
  for (const {article, topics, text} of papers) {
    article.hidden = (topic.value && !topics.includes(topic.value)) || !words.every(word => text.includes(word));
    if (!article.hidden) count++;
  }
  for (const section of document.querySelectorAll(".year")) {
    section.hidden = !section.querySelector(".paper:not([hidden])");
  }
  clearFilters.hidden = !search.value && !topic.value;
  statusLine.textContent = count ? count + (count === 1 ? " paper" : " papers") : "No matching papers";
}
search.addEventListener("input", filterPapers);
topic.addEventListener("change", filterPapers);
clearFilters.addEventListener("click", () => {
  topic.value = search.value = "";
  filterPapers();
  search.focus();
});
filters.hidden = false;
filterPapers();

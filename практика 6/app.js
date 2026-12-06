"use strict";

const form = document.getElementById("commentForm");
const nameInput = document.getElementById("name");
const commentInput = document.getElementById("comment");
const message = document.getElementById("message");
const list = document.getElementById("comments");
const count = document.getElementById("count");
const empty = document.getElementById("empty");
const lengthCounter = document.getElementById("lengthCounter");

let comments = [];
let nextId = 1;

function showMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type}`;
  message.hidden = false;
}

function validate(name, text) {
  if (name.length < 2 || name.length > 30) {
    return { field: nameInput, error: "Имя должно содержать от 2 до 30 символов." };
  }
  if (text.length < 1 || text.length > 200) {
    return { field: commentInput, error: "Комментарий должен содержать от 1 до 200 символов." };
  }
  return null;
}

function updateCount() {
  count.textContent = String(comments.length);
  empty.hidden = comments.length !== 0;
}

function updateLength() {
  lengthCounter.textContent = `${commentInput.value.trim().length} / 200`;
}

// Пользовательский ввод помещается в DOM только через textContent.
function createCommentCard(comment) {
  const card = document.createElement("li");
  card.className = "comment-card";
  card.dataset.id = String(comment.id);

  const header = document.createElement("div");
  header.className = "comment-header";
  const authorBlock = document.createElement("div");
  const author = document.createElement("h3");
  author.className = "comment-author";
  author.textContent = comment.name;
  const number = document.createElement("span");
  number.className = "comment-number";
  number.textContent = `Комментарий № ${comment.id}`;
  authorBlock.append(author, number);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "delete";
  button.textContent = "Удалить";
  button.addEventListener("click", () => {
    comments = comments.filter(item => item.id !== comment.id);
    card.remove();
    updateCount();
    showMessage("Комментарий удалён.", "success");
  });
  header.append(authorBlock, button);

  const body = document.createElement("p");
  body.className = "comment-body";
  body.textContent = comment.text;
  card.append(header, body);
  return card;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const text = commentInput.value.trim();
  nameInput.removeAttribute("aria-invalid");
  commentInput.removeAttribute("aria-invalid");

  const result = validate(name, text);
  if (result) {
    result.field.setAttribute("aria-invalid", "true");
    showMessage(result.error, "error");
    result.field.focus();
    return;
  }

  // Для отладки: поставьте breakpoint на следующей строке.
  const comment = { id: nextId++, name, text };
  comments.push(comment);
  list.append(createCommentCard(comment));
  updateCount();
  form.reset();
  updateLength();
  showMessage("Комментарий успешно добавлен.", "success");
});

commentInput.addEventListener("input", updateLength);
updateCount();
updateLength();

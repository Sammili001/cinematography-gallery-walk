const quiz = [
 ["You want the brick column to stand out while keeping the campus recognizable. Which image better serves that intention, and why?",
  ["Image A, because the sharp background competes less with the column", "Image B, because the column stays sharp while the softer background still gives context", "Image B, because a softer background makes the column itself larger"], 1,
  "B shows a shallower depth of field. The column stays sharp while the campus softens. The viewer can still make out the setting.",
  [["quiz/dof-13.jpg", "Image A", "A brick column with campus buildings in the distance"], ["quiz/dof-14.jpg", "Image B", "The same view of a brick column and campus buildings"]]],
 ["With ISO, shutter speed, and focus fixed, you open the aperture from f/8 to f/4. What should you expect?", ["A brighter image and a softer background", "A brighter image and a sharper background", "A darker image and a softer background"], 0, "At f/4, more light passes through the lens and less of the scene looks sharp at the same focus distance."],
 ["You want a portrait that feels a little uneasy, with one cheek clearly visible and part of the expression in shadow. Which example is the best starting point?",
  ["Portrait A, with more even light across the face", "Portrait C, with a bright outline and few readable facial details", "Portrait B, with one side of the face lit and the other in shadow"], 2,
  "B gives you both a readable cheek and a shadow across part of the face. That combination supports this specific intention. The performance and the rest of the scene can change how it feels.",
  [["front.jpg", "Portrait A", "Portrait with both sides of the face visible"], ["side.jpg", "Portrait B", "Portrait with one cheek brighter and a shadow on the other side"], ["back.jpg", "Portrait C", "Dark portrait with a bright rim around the head"]]],
 ["Your teammate moves a key across the frame. With aperture and ISO fixed, what changes when you go from 1/60 s to 1/250 s?", ["More motion blur and a brighter image", "Less motion blur and a darker image", "Less motion blur and a brighter image"], 1, "At 1/250 s, each frame is exposed for less time. It collects less light and shows less motion blur."],
 ["The scene is about someone returning to a familiar room after being away. If you want the room to feel unexpectedly distant, which lighting choice would you try first?",
  ["Try Image A’s cooler look and see whether the blue-green light makes the familiar room feel less welcoming", "Try Image B because amber light always makes a room feel distant", "Pick the brighter image because brightness alone determines how welcoming a room feels"], 0,
  "A is a defensible starting point for the stated intention. Color is one cue, so watch the result with the acting, framing, and story context in mind.",
  [["quiz/cool-room.jpg", "Image A", "A figure beside a window in a blue-green room"], ["quiz/warm-room.jpg", "Image B", "The same room with yellow-orange light"]]],
 ["A teammate changes the light’s Temperature and then adjusts the camera’s white balance to compensate. Why is that a problem if you want to compare the light color?",
  ["White balance moves the virtual light and changes where the shadow falls", "Changing both is the best way to isolate the light, because the camera will correct every other difference", "White balance can change how warm or cool the recorded image looks, so keep it fixed for this test"], 2,
  "The light’s Temperature changes the light source. White balance changes how the camera renders it. Lock white balance to make the change in light color easier to judge."],
 ["Your shot is too dark. You leave aperture and shutter speed alone and raise ISO from 100 to 800. What should you check in playback?", ["Whether the background has become sharper", "Whether the moving subject has less blur", "Whether the image is brighter and noise has become more visible"], 2, "Raising ISO can make the recorded image brighter and noise more noticeable. Check the darker parts of the frame."],
 ["Imagine reframing this shot from Lamp so the person in the background is large and sharp and the lamp is small. What would most likely change?",
  ["Attention would shift toward the person, giving viewers less reason to study the lamp", "The lamp would draw the same attention because its color does not change", "The lamp would become more prominent because the viewer sees less of it"], 0,
  "The original foreground framing, relative sharpness, and color contrast give the lamp attention. A new frame that emphasizes the person would change the visual emphasis.",
  [["quiz/lamp.jpg", "Lamp (2002)", "A red lamp in the foreground, with a blurred person and a blue-lit staircase behind it"]]],
 ["On playback, the outline of the key is clear, but you can barely see the scratches. You want to find out whether a different light direction will reveal them. What should you do next?",
  ["Move the key light to the side, keep the camera settings fixed, and reshoot", "Move the key light and raise ISO, then reshoot", "Move the camera closer and keep the light where it is"], 0,
  "Move only the key light and reshoot. Comparing the same detail before and after helps you see whether the new light direction reveals the scratches."],
 ["A character about to leave home pauses over a mug they used every morning. You want this moment to feel familiar and comforting. Which plan is the best starting point?",
  ["Start with cool light because a departure scene should always feel sad", "Try warm light on the mug and ask a viewer how the moment feels", "Make the whole room as bright as possible so the mug looks important"], 1,
  "Warm light is one choice worth testing for this scene. A director might choose cool light for a comforting moment, or use a contrast between lighting and action to create irony or humor. Choose a look for your artistic intention and ask viewers what they felt."]
];
const get = id => document.getElementById(id);
const el = (tag, text) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
};
quiz.forEach(([question, options, correct, explanation, images], index) => {
  const item = el("section");
  item.className = "question";
  item.append(el("h2", `${index + 1}. ${question}`));
  if (images) {
    const group = el("div");
    group.className = "quiz-images";
    if (images.length === 1) group.classList.add("quiz-single-image");
    for (const [file, caption, description] of images) {
      const figure = el("figure");
      const image = el("img");
      image.src = "assets/" + file;
      image.alt = description;
      image.loading = "lazy";
      figure.append(image, el("figcaption", caption));
      group.append(figure);
    }
    item.append(group);
  }
  const choices = el("ol");
  choices.type = "A";
  options.forEach(option => choices.append(el("li", option)));
  const answer = el("details");
  const heading = el("summary", "Show answer");
  const letter = String.fromCharCode(65 + correct);
  answer.append(heading, el("p", `${letter} — ${explanation}`));
  answer.addEventListener("toggle", () => {
    heading.textContent = answer.open ? "Hide answer" : "Show answer";
  });
  item.append(choices, answer);
  get("questions").append(item);
});

const lessonListToggle = get("lesson-list-toggle");
function setLessonList(showList) {
  get("lesson-theory-overview").hidden = showList;
  get("lesson-full-list").hidden = !showList;
  lessonListToggle.setAttribute("aria-expanded", String(showList));
  lessonListToggle.textContent = showList ? "Show theory overview" : "View all seven lessons";
}
lessonListToggle.addEventListener("click", () => setLessonList(get("lesson-full-list").hidden));

const flyer = get("flyer");
const turnButton = flyer.querySelector("[data-turn]");
function setFlyer(reverse) {
  get("design").hidden = reverse;
  get("demonstrations").hidden = !reverse;
  get("flyer-status").textContent = reverse ? "Reverse · Pages 4–6" : "Front · Pages 1–3";
  const paper = reverse ? get("demonstrations") : get("design");
  paper.getAnimations().forEach(animation => animation.cancel());
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    paper.animate([{opacity:.65,transform:"scaleX(.975)"},{opacity:1,transform:"scaleX(1)"}], {duration:230,easing:"ease-out"});
  }
  flyer.scrollTop = 0;
}
turnButton.addEventListener("click", () => setFlyer(!get("design").hidden));
document.querySelectorAll("[data-open]").forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.open === "flyer") {
      setLessonList(false);
      setFlyer(false);
    }
    const dialog = get(button.dataset.open);
    if (dialog.id === "quiz") {
      dialog.querySelectorAll("details[open]").forEach(answer => {
        answer.open = false;
        answer.querySelector("summary").textContent = "Show answer";
      });
    }
    dialog.showModal();
    if (dialog.id === "quiz") dialog.scrollTop = 0;
  });
});
document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => button.closest("dialog").close()));

const slideDialog = get("slides");
const slideFace = get("slide-face");
const slideImage = get("slide-image");
const slideLinks = get("slide-links");
const slidePrevious = get("slide-prev");
const slideNext = get("slide-next");
const teacherToggle = get("teacher-toggle");
const teacherNotes = get("teacher-notes");
const teacherNoteList = teacherNotes.querySelector("dl");
let slideIndex = 0;

function updateTeacherNotes() {
  if (teacherNotes.hidden) return;
  const labels = slideIndex === lessonSlides.length - 1
    ? ["Prepare", "Ask", "Fallback"]
    : ["Say", "Ask", "Students / Cue"];
  teacherNoteList.replaceChildren();
  lessonTeacherNotes[slideIndex].forEach((note, index) => {
    if (!note) return;
    const label = el("dt");
    const content = el("dd");
    label.textContent = labels[index];
    content.textContent = note;
    teacherNoteList.append(label, content);
  });
}

teacherToggle.addEventListener("click", () => {
  const showNotes = teacherNotes.hidden;
  teacherNotes.hidden = !showNotes;
  teacherToggle.setAttribute("aria-expanded", String(showNotes));
  teacherToggle.textContent = showNotes ? "Class Slides" : "Teacher’s Notes";
  slideDialog.classList.toggle("teacher-view", showNotes);
  updateTeacherNotes();
});

function showSlide(index, animate = true) {
  if (index < 0 || index >= lessonSlides.length) return;
  const direction = index < slideIndex ? -1 : 1;
  slideIndex = index;
  updateTeacherNotes();
  const slide = lessonSlides[slideIndex];
  slideImage.src = slide.file;
  slideImage.alt = [slide.title, slide.description].filter(Boolean).join(". ");
  slideLinks.replaceChildren();
  for (const [url, title, left, top, width, height] of slide.links) {
    const link = el("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", title);
    Object.assign(link.style, {left: left + "%", top: top + "%", width: width + "%", height: height + "%"});
    slideLinks.append(link);
  }
  get("slide-count").textContent = `${String(index + 1).padStart(2,"0")} / ${lessonSlides.length}`;
  slidePrevious.disabled = index === 0;
  slideNext.disabled = index === lessonSlides.length - 1;
  if (document.activeElement === slidePrevious && slidePrevious.disabled) slideNext.focus();
  if (document.activeElement === slideNext && slideNext.disabled) slidePrevious.focus();
  if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    slideFace.getAnimations().forEach(animation => animation.cancel());
    slideFace.animate([
      {opacity:.62,transform:`perspective(1400px) translateX(${direction * 15}px) rotateY(${direction * 5}deg)`},
      {opacity:1,transform:"perspective(1400px) translateX(0) rotateY(0)"}
    ], {duration:310,easing:"cubic-bezier(.22,.61,.36,1)"});
  }
  for (const nearby of [lessonSlides[index - 1], lessonSlides[index + 1]]) {
    if (nearby) new Image().src = nearby.file;
  }
}

slidePrevious.addEventListener("click", () => showSlide(slideIndex - 1));
slideNext.addEventListener("click", () => showSlide(slideIndex + 1));
slideDialog.addEventListener("keydown", event => {
  const destination = {ArrowLeft:slideIndex - 1,ArrowRight:slideIndex + 1,Home:0,End:lessonSlides.length - 1}[event.key];
  if (destination === undefined) return;
  event.preventDefault();
  showSlide(destination);
});
showSlide(0,false);

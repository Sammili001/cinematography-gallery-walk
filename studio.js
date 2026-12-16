const quiz = [
  ["You want a portrait that feels a little uneasy, with one cheek clearly visible and part of the expression in shadow. Which example is the best starting point?",["Portrait A, with more even light across the face","Portrait C, with a bright outline and few readable facial details","Portrait B, with one side of the face lit and the other in shadow"],2,"B gives you both a readable cheek and a shadow across part of the face. That combination supports this specific intention. The performance and the rest of the scene can change how it feels.",[["front.jpg","Portrait A","Portrait with both sides of the face visible"],["side.jpg","Portrait B","Portrait with one cheek brighter and a shadow on the other side"],["back.jpg","Portrait C","Dark portrait with a bright rim around the head"]]],
  ["The key light already gives you the shadows you want, but the shadow side of the face is too dark. What would you try first?",["Move the key behind the subject","Add a small amount of fill on the shadow side","Brighten the light behind the subject"],1,"Fill lifts shadows while letting you keep the main light in its original position."],
  ["A direct lamp makes a sharp shadow under the subject’s nose. Which change would help soften that edge?",["Place diffusion between the lamp and the subject","Place a color gel in front of the lamp","Place a flag between the lamp and the background"],0,"A diffusion frame can make the light reaching the subject come from a larger apparent area, softening the shadow edge."],
  ["The scene is about someone returning to a familiar room after being away. If you want the room to feel unexpectedly distant, which lighting choice would you try first?",["Try Image A’s cooler look and see whether the blue-green light makes the familiar room feel less welcoming","Try Image B because amber light always makes a room feel distant","Pick the brighter image because brightness alone determines how welcoming a room feels"],0,"A is a defensible starting point for the stated intention. Color is one cue, so watch the result with the acting, framing, and story context in mind.",[["quiz/cool-room.jpg","Image A","A figure beside a window in a blue-green room"],["quiz/warm-room.jpg","Image B","The same room with yellow-orange light"]]],
  ["You want to change the color of light on a prop while keeping the other lights and the camera’s white balance fixed. What should you use?",["A white diffusion frame","A black flag","A color gel on the light aimed at the prop"],2,"A color gel changes the light from the source it’s placed on. Other sources can keep their original color."],
  ["The light on the actor looks right, but some of it spills onto the wall. Which tool would help you keep the wall darker?",["A fill light aimed at the actor","A flag positioned to block light headed toward the wall","A diffusion frame in front of the lamp"],1,"A flag blocks the part of the beam that reaches the wall. Position it so the light on the actor stays the way you want it."],
  ["You’re comparing two gels on the same lamp. Why should you lock the camera’s white balance?",["So the camera renders both takes with the same color setting","So the two gels transmit the same amount of light","So the shadows fall in the same direction"],0,"White balance affects how the camera renders color. Locking it lets you compare the gels under the same camera setting."],
  ["On playback, the outline of the key is clear, but you can barely see the scratches. You want to find out whether a different light direction will reveal them. What should you do next?",["Move the key light to the side, keep the camera settings fixed, and reshoot","Move the key light and raise ISO, then reshoot","Move the camera closer and keep the light where it is"],0,"Move only the key light and reshoot. Comparing the same detail before and after helps you see whether the new light direction reveals the scratches."],
  ["You want the brick column to stand out while keeping the campus recognizable. Which image better serves that intention, and why?",["Image A, because the sharp background competes less with the column","Image B, because the column stays sharp while the softer background still gives context","Image B, because a softer background makes the column itself larger"],1,"B shows a shallower depth of field. The column stays sharp while the campus softens. The viewer can still make out the setting.",[["quiz/dof-13.jpg","Image A","A brick column with campus buildings in the distance"],["quiz/dof-14.jpg","Image B","The same view of a brick column and campus buildings"]]],
  ["With ISO, shutter speed, and focus fixed, you open the aperture from f/8 to f/4. What should you expect?",["A brighter image and a softer background","A brighter image and a sharper background","A darker image and a softer background"],0,"At f/4, more light passes through the lens and less of the scene looks sharp at the same focus distance."]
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
const slideFirst = get("slide-first");
const slidePrevious = get("slide-prev");
const slideNext = get("slide-next");
const teacherToggle = get("teacher-toggle");
const teacherNotes = get("teacher-notes");
const teacherNoteList = teacherNotes.querySelector("dl");
let slideIndex = 0;

function updateTeacherNotes() {
  if (teacherNotes.hidden) return;
  const labels = ["Say", "Ask", "Students / Cue"];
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
  slideFirst.disabled = index === 0;
  slidePrevious.disabled = index === 0;
  slideNext.disabled = index === lessonSlides.length - 1;
  if ((document.activeElement === slideFirst || document.activeElement === slidePrevious) && index === 0) slideNext.focus();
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

slideFirst.addEventListener("click", () => showSlide(0));
slidePrevious.addEventListener("click", () => showSlide(slideIndex - 1));
slideNext.addEventListener("click", () => showSlide(slideIndex + 1));
slideDialog.addEventListener("keydown", event => {
  const destination = {ArrowLeft:slideIndex - 1,ArrowRight:slideIndex + 1,Home:0,End:lessonSlides.length - 1}[event.key];
  if (destination === undefined) return;
  event.preventDefault();
  showSlide(destination);
});
showSlide(0,false);

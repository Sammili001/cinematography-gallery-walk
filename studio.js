const quiz = [
 ["Which kind of light does a camera’s built-in meter measure?", ["Incident light","Reflected light"], [1], "It measures light reflected from the scene toward the camera. An incident meter measures light falling on the subject."],
 ["You move from 24 to 48 fps at the same shutter angle. If your first take was at f/4, which aperture maintains exposure?", ["f/2","f/2.8","f/4","f/5.6"], [1], "Doubling the frame rate halves exposure time at a fixed shutter angle. Open one stop, from f/4 to f/2.8."],
 ["With all other settings fixed, what happens when you change from f/2.8 to f/8?", ["The image gets darker","Brightness stays the same","The image gets brighter"], [0], "A higher f-number means a smaller opening. This change reduces exposure by three stops."],
 ["What should a filmmaker generally use light and framing to draw attention to?", ["The brightest background","The detail that matters to the story","Whatever moves fastest"], [1], "Directing attention is a storytelling decision. Light and framing can make relevant information easier to see."],
 ["Which are the three additive primaries of light? Choose three.", ["Red","Orange","Yellow","Green","Blue","Violet"], [0,3,4], "Red, green and blue are the additive primaries used in displays and color mixing."],
 ["What does a balanced combination of red, green and blue light produce?", ["Cyan","Magenta","Black","White"], [3], "A balanced additive mixture of all three primaries is perceived as white."],
 ["Which are the additive secondary colors? Choose three.", ["Cyan","Yellow","Magenta","Black","Indigo","Orange"], [0,1,2], "Green and blue make cyan, red and green make yellow, and red and blue make magenta."],
 ["Which is a common photographic reference for daylight?", ["2700 K","3200 K","4300 K","5600 K"], [3], "5600 K is a common daylight reference. Actual daylight varies with weather and time of day."],
 ["Which is the standard reference for cinema tungsten lighting?", ["2700 K","3200 K","4300 K","5600 K"], [1], "Cinema tungsten is conventionally balanced near 3200 K, warmer in appearance than daylight."],
 ["A reddish-orange light rated at 2000 K is generally described as what?", ["Warm","Cool","Neutral"], [0], "Lower color temperatures correspond to warmer-looking amber and red tones in this range."]
];
const get = id => document.getElementById(id);
const el = (tag, text) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
};
quiz.forEach(([question, options, correct, explanation], index) => {
  const item = el("section");
  item.className = "question";
  item.append(el("h2", `${index + 1}. ${question}`));
  const choices = el("ol");
  choices.type = "A";
  options.forEach(option => choices.append(el("li", option)));
  const answer = el("details");
  const heading = el("summary", "Show answer");
  const letters = correct.map(i => String.fromCharCode(65 + i)).join(", ");
  answer.append(heading, el("p", `${letters} — ${correct.map(i => options[i]).join(", ")}. ${explanation}`));
  answer.addEventListener("toggle", () => {
    heading.textContent = answer.open ? "Hide answer" : "Show answer";
  });
  item.append(choices, answer);
  get("questions").append(item);
});

const flyer = get("flyer");
const turnButton = flyer.querySelector("[data-turn]");
function setFlyer(reverse) {
  get("design").hidden = reverse;
  get("demonstrations").hidden = !reverse;
  turnButton.textContent = reverse ? "Flip to front" : "Flip over";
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
    if (button.dataset.open === "flyer") setFlyer(false);
    get(button.dataset.open).showModal();
  });
});
document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => button.closest("dialog").close()));

const slideDialog = get("slides");
const slideFace = get("slide-face");
const slideImage = get("slide-image");
const slideLinks = get("slide-links");
const slidePrevious = get("slide-prev");
const slideNext = get("slide-next");
let slideIndex = 0;

function showSlide(index, animate = true) {
  if (index < 0 || index >= lessonSlides.length) return;
  const direction = index < slideIndex ? -1 : 1;
  slideIndex = index;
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

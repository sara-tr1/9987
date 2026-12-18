// 1. القائمة المتجاوبة: تغيير حالة القائمة عند النقر.
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});

// 2. فلترة بطاقات التجارب عن طريق data-category و DOM.
const filters = document.querySelectorAll(".filter");
filters.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;
    filters.forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    let visible = 0;
    document.querySelectorAll("[data-experience]").forEach(card => {
      card.hidden = category !== "all" && card.dataset.experience !== category;
      if (!card.hidden) visible++;
    });
    document.getElementById("filterStatus").textContent = "عدد التجارب: " + visible;
  });
});

// 3. اختبار معلومات: منع إعادة تحميل الصفحة، ثم فحص الإجابة.
const quiz = document.getElementById("quiz");
if (quiz) {
  quiz.addEventListener("submit", event => {
    event.preventDefault();
    const year = new FormData(quiz).get("year");
    document.getElementById("quizResult").textContent =
      year === "2022" ? "أحسنت! افتُتح المتحف في 2022." : "إجابة غير صحيحة، حاول مرة أخرى.";
  });
}

// 4. الحجز: كائن يربط كل تجربة باسمها وسعرها الافتراضي.
const booking = document.getElementById("bookingForm");
if (booking) {
  const experiences = {
    space: { name: "بعثة إلى المدار", price: 90 },
    nature: { name: "مختبر الحياة", price: 70 },
    tech: { name: "عالم الآلات الذكية", price: 110 }
  };
  const experience = document.getElementById("experience");
  const guests = document.getElementById("guests");
  const packageSelect = document.getElementById("package");
  const receipt = document.getElementById("receipt");
  const initial = new URLSearchParams(location.search).get("experience");
  if (Object.hasOwn(experiences, initial)) experience.value = initial;
  const money = value => value.toLocaleString("en-US") + " د.إ";

  function updateSummary() {
    const selected = experiences[experience.value];
    const count = Math.max(1, Math.min(10, Math.trunc(Number(guests.value)) || 1));
    const extra = Number(packageSelect.value);
    const total = (selected.price + extra) * count;
    document.getElementById("chosen").textContent = selected.name;
    document.getElementById("unit").textContent = money(selected.price);
    document.getElementById("extra").textContent = money(extra);
    document.getElementById("count").textContent = count;
    document.getElementById("total").textContent = money(total);
    receipt.hidden = true;
    return { selected, count, total };
  }

  experience.addEventListener("change", updateSummary);
  guests.addEventListener("input", updateSummary);
  packageSelect.addEventListener("change", updateSummary);
  updateSummary();

  booking.addEventListener("submit", event => {
    event.preventDefault();
    if (!booking.checkValidity()) return;
    const data = updateSummary();
    const name = document.getElementById("name").value.trim();
    if (!name) {
      document.getElementById("name").focus();
      return;
    }
    receipt.textContent = "قسيمة تعليمية ناجحة\n" + name + "\n" +
      data.selected.name + " — " + data.count + " مشارك\n" +
      "الإجمالي: " + money(data.total) + "\nلم يتم إرسال أي طلب أو دفع.";
    receipt.hidden = false;
  });
}

// 5. نموذج التواصل: تحقق محلي فقط بلا إرسال أو حفظ للبيانات.
const messageForm = document.getElementById("messageForm");
if (messageForm) {
  messageForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!messageForm.checkValidity()) return;
    document.getElementById("messageStatus").textContent =
      "تم التحقق من الحقول بنجاح. هذا نموذج محلي ولا يتم إرسال الرسالة.";
  });
}

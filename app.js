
(function () {
  var STORAGE_KEY = "chuxing-packing-v1";
  var DATA = [
    { id: "docs", title: "证件与钱", items: ["护照或身份证", "签证页或入境卡提醒", "机票或车票", "少量现金和银行卡"] },
    { id: "charge", title: "充电和电子", items: ["手机和充电器", "充电宝", "转换插头", "耳机"] },
    { id: "wash", title: "洗漱和日用", items: ["牙刷牙膏", "护肤品和防晒", "毛巾或压缩毛巾", "隐形眼镜或眼镜"] },
    { id: "clothes", title: "衣服", items: ["按天数准备换洗衣物", "一件防风或防水外衣", "舒服的走路鞋", "睡衣"] },
    { id: "meds", title: "药品和其他", items: ["常用药和创可贴", "个人常备药", "雨伞", "少量零食和水"] }
  ];

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  var state = loadState();
  var listEl = document.getElementById("lists");
  var countEl = document.getElementById("count");
  var barEl = document.getElementById("barfill");
  var resetEl = document.getElementById("reset");
  var checkAllEl = document.getElementById("checkall");

  function totalItems() {
    var n = 0;
    for (var i = 0; i < DATA.length; i++) n += DATA[i].items.length;
    return n;
  }

  function checkedCount() {
    var n = 0;
    for (var i = 0; i < DATA.length; i++) {
      var cat = DATA[i];
      for (var j = 0; j < cat.items.length; j++) {
        if (state[cat.id + ":" + j]) n += 1;
      }
    }
    return n;
  }

  function render() {
    listEl.innerHTML = "";
    for (var i = 0; i < DATA.length; i++) {
      var cat = DATA[i];
      var section = document.createElement("section");
      section.className = "cat";
      var h2 = document.createElement("h2");
      h2.textContent = cat.title;
      section.appendChild(h2);
      var ul = document.createElement("ul");
      for (var j = 0; j < cat.items.length; j++) {
        var key = cat.id + ":" + j;
        var li = document.createElement("li");
        if (state[key]) li.className = "checked";
        var input = document.createElement("input");
        input.type = "checkbox";
        input.checked = !!state[key];
        input.setAttribute("data-key", key);
        input.setAttribute("aria-label", cat.items[j]);
        var label = document.createElement("label");
        label.textContent = cat.items[j];
        li.appendChild(input);
        li.appendChild(label);
        ul.appendChild(li);
      }
      section.appendChild(ul);
      listEl.appendChild(section);
    }
    var done = checkedCount();
    var all = totalItems();
    countEl.textContent = "已勾选 " + done + " / " + all;
    barEl.style.width = Math.round((done / all) * 100) + "%";
  }

  listEl.addEventListener("change", function (event) {
    var target = event.target;
    if (!target || target.getAttribute("type") !== "checkbox") return;
    var key = target.getAttribute("data-key");
    if (!key) return;
    if (target.checked) state[key] = true;
    else delete state[key];
    saveState(state);
    render();
  });

  resetEl.addEventListener("click", function () {
    state = {};
    saveState(state);
    render();
  });

  checkAllEl.addEventListener("click", function () {
    for (var i = 0; i < DATA.length; i++) {
      for (var j = 0; j < DATA[i].items.length; j++) {
        state[DATA[i].id + ":" + j] = true;
      }
    }
    saveState(state);
    render();
  });

  render();
})();

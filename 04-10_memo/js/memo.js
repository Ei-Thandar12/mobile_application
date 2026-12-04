"use strict";

window.addEventListener(
  "DOMContentLoaded",
  function () {
    //
    if (typeof localStorage === "undefined") {
      window.alert("このブラウザはLocal Storage機能が実装されていません");
      return;
    } else {
      viewStorage();
      saveLocalStorage();
      delLocalStorage();
      allClearLocalStorage();
      selectTable();
    }
  },
  false
);
function saveLocalStorage() {
  const save = document.getElementById("save");
  save.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const key = document.getElementById("textKey").value;
      const value = document.getElementById("textMemo").value;

      if (key == "" || value == "") {
        playSound("error");
        Swal.fire({
          title: "Memo app",
          html: "Key,　Memoはいずれも必須です。",
          type: "error",
          onOpen: (popup) => {
            popup.style.backgroundImage = `url("./img/qu.gif?t=${Date.now()}")`;
          },
          allowOutsideClick: false,
        });
        return;
      } else {
        let w_msg =
          "LocalStorage に\n「" + key + " " + value + "」\nを保存しますか❓";
        playSound("confirm");
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",

          showCancelButton: true,
          onOpen: (popup) => {
            popup.style.backgroundImage = `url("./img/qu.gif?t=${Date.now()}")`;
          },
        }).then(function (result) {
          if (result.value === true) {
            localStorage.setItem(key, value);
            viewStorage();
            let w_msg =
              "LocalStorageに" + key + " " + value + "を保存しました。";
            playSound("success");
            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              onOpen: (popup) => {
                popup.style.backgroundImage = `url("./img/qu.gif?t=${Date.now()}")`;
              },
              allowOutsideClick: false,
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
}
function selectTable() {
  const btnSelect = document.getElementById("select");
  btnSelect.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      selectCheckBox("select");
    },
    false
  );
}

function selectRadioBtn() {
  let w_sel = "0";
  const radio1 = document.getElementsByName("radio1");
  const table1 = document.getElementById("table1");

  for (let i = 0; i < radio1.length; i++) {
    if (radio1[i].checked) {
      document.getElementById("textKey").value =
        table1.rows[i + 1].cells[1].firstChild.data;
      document.getElementById("textMemo").value =
        table1.rows[i + 1].cells[2].firstChild.data;
      return (w_sel = "1");
    }
  }
  alert("1つ選択してください");
}
function viewStorage() {
  const list = document.getElementById("list");

  while (list.rows[0]) list.deleteRow(0);
  for (let i = 0; i < localStorage.length; i++) {
    let w_key = localStorage.key(i);

    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    let td4 = document.createElement("td");
    list.appendChild(tr);
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);

    td1.innerHTML = "<input name='chkbox1' type='checkbox'>";
    td2.innerHTML = w_key;
    td3.innerHTML = localStorage.getItem(w_key);
    td4.innerHTML = "<img src='./img/tra.png' class='trash'>";
  }
  $("#table1").tablesorter({
    sortList: [[1, 0]],
  });

  $("#table1").trigger("update");
}

function delLocalStorage() {
  const del = document.getElementById("del");
  del.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const chkbox1 = document.getElementsByName("chkbox1");
      const table1 = document.getElementById("table1");

      let w_cnt = 0;
      w_cnt = selectCheckBox("del");

      if (w_cnt >= 1) {
        let w_msg =
          "LocalStorageから選択されている" + w_cnt + "件を削除しますか❓";
        playSound("confirm");
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          onOpen: (popup) => {
            popup.style.backgroundImage = `url("./img/qu.gif?t=${Date.now()}")`;
          },
          showCancelButton: true,
        }).then(function (result) {
          if (result.value) {
            for (let i = 0; i < chkbox1.length; i++) {
              if (chkbox1[i].checked) {
                localStorage.removeItem(
                  table1.rows[i + 1].cells[1].firstChild.data
                );
              }
            }
            viewStorage();

            let w_msg = "LocalStorageから" + w_cnt + "件を削除しました";
            playSound("success");
            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              onOpen: (popup) => {
                popup.style.backgroundImage = `url("./img/qu.gif?t=${Date.now()}")`;
              },
              allowOutsideClick: false,
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
  const table1 = document.getElementById("table1");
  table1.addEventListener("click", (e) => {
    if (e.target.classList.contains("trash") === true) {
      let index = e.target.parentNode.parentNode.rowIndex;
      const key = table1.rows[index].cells[1].firstChild.data;
      const value = table1.rows[index].cells[2].firstChild.data;
      let w_delete = "LocalStorageから" + key + " " + value + "を削除しますか";
      playSound("confirm");
      Swal.fire({
        title: "Memo app",
        html: w_delete,
        type: "question",
        onOpen: (popup) => {
          popup.style.backgroundImage = `url("./img/qu.gif?t=${Date.now()}")`;
        },
        showCancelButton: true,
      }).then((result) => {
        if (result.value === true) {
          localStorage.removeItem(key);
          viewStorage();
          let w_msg = "LocalStorageから" + key + " " + value + "を削除しました";
          playSound("success");
          Swal.fire({
            title: "Memo app",
            html: w_msg,
            text: "LocalStorageから " + key + " " + value + " を削除しました。",
            type: "success",
            onOpen: (popup) => {
              popup.style.backgroundImage = `url("./img/qu.gif?t=${Date.now()}")`;
            },
            allowOutsideClick: false,
          });
        }
      });
    }
  });
}

function allClearLocalStorage() {
  const allClear = document.getElementById("allClear");
  allClear.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      let w_msg = "LocalStorageのデータを全て削除します。よろしいですか❓";
      playSound("confirm");
      Swal.fire({
        title: "Memo app",
        html: w_msg,
        type: "question",
        onOpen: (popup) => {
          popup.style.backgroundImage = `url("./img/qu.gif?t=${Date.now()}")`;
        },
        showCancelButton: true,
      }).then(function (result) {
        if (result.value) {
          localStorage.clear();
          viewStorage();
          let w_msg = "LocalStorageのデータを全て削除しました。";
          playSound("success");
          Swal.fire({
            title: "Memo app",
            html: w_msg,
            type: "success",
            onOpen: (popup) => {
              popup.style.backgroundImage = `url("./img/qu.gif?t=${Date.now()}")`;
            },
            allowOutsideClick: false,
          });
          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    },
    false
  );
}
function selectCheckBox(mode) {
  //let w_sel = "0";
  let w_cnt = 0;
  const chkbox1 = document.getElementsByName("chkbox1");
  const table1 = document.getElementById("table1");
  let w_textKey = "";
  let w_textMemo = "";

  for (let i = 0; i < chkbox1.length; i++) {
    if (chkbox1[i].checked) {
      if (w_cnt === 0) {
        w_textKey = table1.rows[i + 1].cells[1].firstChild.data;
        w_textMemo = table1.rows[i + 1].cells[2].firstChild.data;
      }
      w_cnt++;
    }
  }
  document.getElementById("textKey").value = w_textKey;
  document.getElementById("textMemo").value = w_textMemo;

  if (mode === "select") {
    if (w_cnt === 1) {
      return w_cnt;
    } else {
      playSound("error");
      Swal.fire({
        title: "Memo app",
        html: "1つ選択してください",
        type: "error",
        onOpen: (popup) => {
          popup.style.backgroundImage = `url("./img/qu.gif?t=${Date.now()}")`;
        },
        allowOutsideClick: false,
      });
    }
  }

  if (mode === "del") {
    if (w_cnt >= 1) {
      return w_cnt;
    } else {
      playSound("error");
      Swal.fire({
        title: "Memo app",
        html: "1つ以上選択してください",
        type: "error",
        onOpen: (popup) => {
          popup.style.backgroundImage = `url("./img/qu.gif?t=${Date.now()}")`;
        },
        allowOutsideClick: false,
      });
    }
  }
}

const appSounds = {
  error: new Audio("./img/soundshelfstudio-ui-error-pop-515668.mp3"),
  confirm: new Audio("./img/dragon-studio-ding-sfx-472366.mp3"),
  success: new Audio("./img/freesound_gamestudio-great-success-384935.mp3"),
};

function playSound(type) {
  const sound = appSounds[type];

  if (sound) {
    sound.currentTime = 0;
    sound.play().catch(() => {});
  }
}

// Typing sound
document.addEventListener("input", function (e) {
  if (e.target.id === "textKey" || e.target.id === "textMemo") {
    playSound("typing");
  }
});

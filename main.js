let contactList = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    phoneNumber: "0901234567",
    email: "nguyenvanan@email.com",
  },
  {
    id: 2,
    name: "Trần Thị Bình ",
    phoneNumber: "0912345678",
    email: "tranthibinh@email.com",
  },
  {
    id: 3,
    name: "Lê Văn Cường",
    phoneNumber: "0923456789",
    email: "levancuong@email.com",
  },
  {
    id: 4,
    name: "Phạm Thị Dung",
    phoneNumber: "0934567890",
    email: "phamthidung@email.com",
  },
  {
    id: 5,
    name: "Hoàng Văn Em",
    phoneNumber: "0945678901",
    email: "hoangvanem@email.com",
  },
];
let isUpdate = null;
let currId = contactList[contactList.length - 1].id + 1;
// element

let tbodyElement = document.querySelector("#contact-tbody");
let nameElement = document.querySelector("#contact-name");
let phoneNumberElement = document.querySelector("#contact-phone");
let emailElement = document.querySelector("#contact-email");
let btnElement = document.querySelector(".btn-add");
let formElement = document.querySelector("#contact-form");
// render
const renderList = () => {
  let text = "";
  contactList.forEach((element) => {
    text += ` <tr>
                <td>${element.id}</td>
                <td>${element.name}</td>
                <td>${element.phoneNumber}</td>
                <td>${element.email}</td>
                <td>
                  <div class="action-buttons">
                    <button onclick = "editContact(${element.id})" class="btn-edit">Sửa</button>
                    <button onclick = "delContact(${element.id})" class="btn-delete">Xóa</button>
                  </div>
                </td>
              </tr>`;
  });
  tbodyElement.innerHTML = text;
};
renderList();

// thêm liên hệ

const addContact = () => {
  let newObj = {
    id: currId++,
    name: nameElement.value,
    phoneNumber: phoneNumberElement.value,
    email: emailElement.value,
  };

  contactList.push(newObj);
  renderList();
};

// sửa

const editContact = (id) => {
  let findId = contactList.find((element) => element.id === id);
  isUpdate = findId.id;

  btnElement.textContent = "Cập nhật";
  nameElement.value = findId.name;
  phoneNumberElement.value = findId.phoneNumber;
  emailElement.value = findId.email;
};

btnElement.addEventListener("click", (e) => {
  e.preventDefault();
  if (!isUpdate) {
    addContact();
    console.log(isUpdate);
  } else {
  }
});

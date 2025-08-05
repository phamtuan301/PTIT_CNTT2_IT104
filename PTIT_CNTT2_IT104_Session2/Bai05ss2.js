let phoneBooks = [];
function addContact(name, phone, email) {
    const contact = {
        name: name,
        phone: phone,
        email: email
    };
    phoneBooks.push(contact);
}
function displayContacts() {
    console.log("Danh sách liên hệ:");
    phoneBooks.forEach(contact => {
        console.log(`Tên: ${contact.name}, Số điện thoại: ${contact.phone}, Email: ${contact.email}`);
    });
}
addContact("Nguyen Van A", "0123456789", "aaa@gmail.com");
addContact("Tran Thi B", "0987654321", "dfd@gmail.com");
displayContacts();
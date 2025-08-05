function displayUserInfo(user) {
  let name = user.name;
  let age = user.age;
  let city = user.location.city;
  let country = user.location.country;
  let title = "unknown";
  let company = "unknown";
  if (user.job) {
    title = user.job.title;
    company = user.job.company;
  }
  let email = "unknown";
  let phone = "unknown";
  if (user.contact) {
    email = user.contact.email;
    phone = user.contact.phone;
  }

  return name + " is " + age + " years old, lives in " + city + ", " + country +
    ", works as " + title + " at " + company +
    ", and can be contacted via " + email + " or " + phone + ".";
}

console.log(displayUserInfo({
  name: "John",
  age: 25,
  location: { city: "Hanoi", country: "Vietnam" },
  contact: { email: "john@example.com", phone: "0123456789" },
  job: { title: "Developer", company: "Tech Corp" }
}));
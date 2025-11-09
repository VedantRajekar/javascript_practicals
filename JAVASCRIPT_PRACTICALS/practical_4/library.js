function menu() {
  return prompt(
    "Library Management Menu:\n" +
    "1. Compare two books (by pages)\n" +
    "2. Generate factorial-based Ticket ID\n" +
    "3. Check if note contains 'Library'\n" +
    "4. Store & retrieve rare book note (closure)\n" +
    "5. Reverse ISBN and check palindrome\n" +
    "6. Check if book title is palindrome\n" +
    "7. Square root of total pages read\n" +
    "8. Check if shelf number is prime\n" +
    "9. Exit\n\n" +
    "Enter your choice:"
  )
}

function compareBooks() {
  let a = parseInt(prompt("Enter pages of first book:"))
  let b = parseInt(prompt("Enter pages of second book:"))
  if (isNaN(a) || isNaN(b)) {
    console.log("Error: Invalid input")
    return
  }
  if (a > b) {
    console.log("Thicker book has", a, "pages")
  } else {
    console.log("Thicker book has", b, "pages")
  }
}

function ticketID() {
  let n = parseInt(prompt("Enter a number for ticket ID:"))
  if (isNaN(n) || n < 0) {
    console.log("Error: Invalid input")
    return
  }
  let fact = 1
  let i = 1
  while (i <= n) {
    fact = fact * i
    i++
  }
  console.log("Generated Ticket ID:", fact)
}

function checkNote() {
  let note = prompt("Enter note:")
  if (note.includes("Library") || note.includes("library")) {
    console.log(true)
  } else {
    console.log(false)
  }
}

function rareBookClosure() {
  let password = prompt("Set a password:")
  let note = "Rare Book Note"
  function shelf(pass) {
    if (pass === password) {
      return note
    } else {
      return "Access Denied"
    }
  }
  let attempt = prompt("Enter password to access note:")
  console.log(shelf(attempt))
}

function reverseISBN() {
  let isbn = parseInt(prompt("Enter ISBN number:"))
  if (isNaN(isbn)) {
    console.log("Error: Invalid input")
    return
  }
  let str = Math.abs(isbn).toString()
  let reversed = str.split("").reverse().join("")
  let result = isbn < 0 ? "-" + reversed : reversed
  console.log("Reversed ISBN:", result)
  console.log("Palindrome check:", str === reversed)
}

function titlePalindrome() {
  let title = prompt("Enter book title:")
  let str = title.toLowerCase().replace(/\s+/g, "")
  let reversed = str.split("").reverse().join("")
  console.log(str === reversed)
}

function sqrtPages() {
  let pages = parseInt(prompt("Enter total pages read:"))
  if (isNaN(pages)) {
    console.log("Error: Invalid input")
    return
  }
  if (pages < 0) {
    console.log("Error: Negative numbers not allowed")
    return
  }
  console.log("Square root of pages:", Math.sqrt(pages))
}

function primeShelf() {
  let num = parseInt(prompt("Enter shelf number:"))
  if (isNaN(num) || num < 2) {
    console.log("Error: Invalid input")
    return
  }
  let prime = true
  let i = 2
  while (i <= Math.sqrt(num)) {
    if (num % i === 0) {
      prime = false
      break
    }
    i++
  }
  console.log("Prime check:", prime)
}
// Main loop
let running = true
while (running) {
  let choice = menu()
  if (choice === "1") compareBooks()
  else if (choice === "2") ticketID()
  else if (choice === "3") checkNote()
  else if (choice === "4") rareBookClosure()
  else if (choice === "5") reverseISBN()
  else if (choice === "6") titlePalindrome()
  else if (choice === "7") sqrtPages()
  else if (choice === "8") primeShelf()
  else if (choice === "9") {
    console.log("Exiting...")
    running = false
  } else {
    console.log("Invalid choice")
  }
}

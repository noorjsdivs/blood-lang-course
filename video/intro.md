# Intro

This is the trailer for reading on camera. It has the same words as [parts/00-trailer/audio.md](parts/00-trailer/audio.md),
which is the version for Voice Studio. If you change one, change the other.

**Say** is what you read aloud. **Show** is what is on the screen.

## Before you record

- **Blood comes first.** The language gets about four of the six minutes, and the website gets less than one.
- **Run the numbers yourself:** the race (`docs/ch07.md`) and `time blood check` twice. Then "on my Mac" is true.
- **For the page counter and the race of two requests:** run `blood new hello`, and paste the examples "Find a pagination
  error" and "Race two requests" from Blood's README at the end of `main.blood`.
- **The model check covers a small model, not the whole app.** Keep the words "a small model".

## 1. Cold open

**Show:** ch06: `blood test`, all 16 green. ch06 and ch07 have the same `send`. Big text: 16 tests. All green.

**Say:**

> Every test in this project is green. All sixteen of them. And still, this code gives away free money.

## 2. The language finds it

**Show:** ch07: `blood test`, zoomed in on the four steps. Big text: Found in 4 steps

**Say:**

> So I ask one more question, and this time I let the language look for the answer.
>
> There. It found the bug, and it wrote down exactly how it happens, in four steps.
>
> This isn't a tool from some other company. It comes with the language. And the language is called Blood.

## 3. Welcome

**Show:** The Blood logo from the official README, then the channel card. Big text: Blood

**Say:**

> Hey, welcome to ReactBD. I'm Noor. Today we learn a brand new programming language, from the very first line.
>
> And we don't learn it with toy examples. We build something real with it, an app that sends money. Because with money, you find out very quickly what a language is worth.

## 4. What Blood is

**Show:** Server, terminal tool, desktop app and browser around one Blood file. Then `ls -lh bin/wallet` at ch08. Big text: One file. 5 MB.

**Say:**

> So what is Blood? It's a language for building almost anything. A server, a tool for the terminal, a desktop app, or code that runs inside the browser.
>
> It turns your code into real machine code. So at the end you have one file, and you just start it. This one here is our whole wallet, and it's five megabytes. Even Blood's own compiler is written in Blood.

## 5. It looks familiar

**Show:** `wallet/transfer.blood` at ch03 next to the same function in TypeScript

**Say:**

> And if you know TypeScript, you can already read a lot of it. Functions, types, arrow functions, even the double question mark. But then you see some words that you don't know. And those are the reason I made this course.

## 6. Rules in the type

**Show:** `wallet/amount.blood` at ch02, then `send` with a 0 and `blood check`. Big text: Wrong amount? Doesn't compile.

**Say:**

> Here's the first one. In Blood, a type can have a rule. This amount has to be more than zero, and at most twenty five thousand taka. I try to send zero, and it doesn't compile. I never even ran it.

## 7. Errors you can see

**Show:** `send` at ch03: light up `fails { TransferError }`. Big text: Errors you can see

**Say:**

> The second one is the word fails. In TypeScript, a function can throw, and nothing tells you. Here, it's written in the first line. If you forget to handle an error, your code doesn't compile.

## 8. What does it touch

**Show:** `send` at ch08: light up `needs { Store, std.sys.Clock }`. Big text: What does it touch?

**Say:**

> And then my favorite, the word needs. This function needs a store and a clock. That's all it can touch. It can't read a file, and it can't go online, unless it says so right here.
>
> Think about that for a second. You know what a function can do to your computer, and you haven't read its code.

## 9. Fakes without tricks

**Show:** `wallet/transfer_tests.blood` at ch08: the test clock and the full disk. Big text: A broken disk in 6 lines

**Say:**

> And that makes testing wonderful. In a test, you simply hand it another clock, or another store. Do you want to know what happens when the disk is full? Six lines, and you have a broken disk.

## 10. Blood picks the numbers

**Show:** `page_count` from Blood's README in the `hello` project, `blood test`. Big text: 535, then 1

**Say:**

> You can also let Blood choose the test numbers. This little function counts pages, and it has a bug. Blood finds it with five hundred and thirty five rows. But it doesn't stop there. It makes the problem smaller and smaller, until only one row is left. That's the example you want to look at.

## 11. Free money

**Show:** ch07: two sends at the same moment, then the balances. Big text: sent, sent. If one is refused, reset and try again

**Say:**

> Now, back to our free money. This person has a thousand taka, and sends all of it to two friends, at the same moment.
>
> Sent. And sent. A thousand taka just became two thousand. I tried it forty times on my Mac, and it worked thirty six times.

## 12. Every order

**Show:** Two transfers whose steps slide past each other in every order. Big text: Every order. Not just some.

**Say:**

> How do you test something like that? It depends on luck. So I describe the transfer as a small model, and Blood walks through every order the steps can happen in. Not a few of them. All of them.
>
> That's called model checking. It's something people normally learn a whole other language for.

## 13. It remembers

**Show:** `time blood check` twice at ch08. On this Mac: 2.6 s, then 0.04 s. Run it yourself first

**Say:**

> And you don't have to wait for all this. The first check of our wallet takes a few seconds. Then I check again, and it's done before my finger is off the key. Blood remembers what hasn't changed, and it only does the rest.

## 14. One owner

**Show:** One value handed from one name to the next. Big text: One owner. No garbage collector.

**Say:**

> Underneath, there's no garbage collector. Every value has one owner, and Blood checks that while it compiles. If you've looked at Rust, you know the idea. If not, don't worry, we'll meet it slowly.

## 15. A race

**Show:** `race` from Blood's README in the `hello` project

**Say:**

> It can also do several things at once. Here, two requests start together. The faster one wins, the other one is stopped, and nothing is left running behind your back.

## 16. A lot in the box

**Show:** The list "Batteries included" in Blood's README. Scroll slowly

**Say:**

> And a lot comes in the box. HTTP, JSON, databases, native windows, even SQLite, written again in Blood. For our whole server, we don't need a single package from anybody else.

## 17. What we build

**Show:** The finished wallet: coins, a transfer, a second window that follows. Dark theme first. Big text: Built with Blood

**Say:**

> So that's the language. And this is what we'll build with it. It's called Blood Wallet. Five people, five coins, and all the money logic behind it is Blood.
>
> I send some money, and the second window follows by itself. If the connection drops, you can press Send again, and it's still paid only once.

## 18. Blood everywhere

**Show:** The form says no while you type, then the assistant's card and Approve

**Say:**

> When I type too much, the page says no straight away. That's also Blood, the very same rules, running in the browser as WebAssembly.
>
> And an AI assistant can ask for a transfer, but it can never make one. That isn't a promise in a text. The compiler won't let it. The website is in React, and we build that too. But Blood is the star here.

## 19. The way there

**Show:** The list of chapters from the README. Light up each group as it is named

**Say:**

> We start with an empty folder, in the terminal. Your first types, clear errors, a real database, and tests that need no luck. Then we find the free money bug, and we fix it.
>
> After that, our wallet gets an API and a face. And at every step, I put Blood next to the TypeScript that you already know. So you need some React and some TypeScript. You don't need any Blood.

## 20. Honest limits

**Show:** The warning in Blood's README. Big text: Very new. Will change.

**Say:**

> Now let me be honest with you. Blood is at version 0.0.28. It's very young, it will change, and its own makers say, don't use it in production yet. So use the same version as me. And the money in our app is fake.
>
> But the ideas in it aren't going away. When you go back to your own TypeScript on Monday, you'll look at it differently.

## 21. Close

**Show:** Subscribe card, then an empty folder

**Say:**

> If you like to see new things early, subscribe and turn on the bell.
>
> So, an empty folder, and a language that hardly anybody knows yet. Let's go.

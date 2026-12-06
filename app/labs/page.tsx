import Link from "next/link";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <h3>Xinyu Wang</h3>
      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">
            Lab 4: Client State
          </Link>
        </li>
        <li>
          <Link href="/labs/lab5">Lab 5</Link>
        </li>
        <li>
          <Link href="/" id="wd-kambaz-link">
            Kambaz
          </Link>
        </li>
      </ul>
      <div id="wd-final-project">
        <h3>Final Project: Kambaz Quizzes</h3>
        <ul>
          <li>Team: Xinyu Wang, Section 02</li>
          <li>
            Frontend repository:{" "}
            <a href="https://github.com/wangx24/cs5610-webdev-client/tree/project">
              github.com/wangx24/cs5610-webdev-client
            </a>
          </li>
          <li>
            Backend repository:{" "}
            <a href="https://github.com/wangx24/cs5610-webdev-server/tree/project">
              github.com/wangx24/cs5610-webdev-server
            </a>
          </li>
          <li>
            Frontend live:{" "}
            <a href="https://kambaz-quizzes-phi.vercel.app">
              kambaz-quizzes-phi.vercel.app
            </a>
          </li>
          <li>
            Backend live:{" "}
            <a href="https://kambaz-quizzes-server-7bkx.onrender.com/api/courses">
              kambaz-quizzes-server-7bkx.onrender.com
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

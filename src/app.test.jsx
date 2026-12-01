import { render, screen, cleanup } from "@testing-library/react"; 
import '@testing-library/jest-dom/vitest';
import { MemoryRouter } from "react-router-dom";
import Register from "./components/registration/register";
import Login from "./components/login/login";
import Home from "./components/Home/home";
import { describe, test, expect,afterEach } from "vitest";

describe("Register component", () => {
    test('renders Register component', () => {
    render(<MemoryRouter><Register/></MemoryRouter>);
    const buttonElement = screen.getByRole('button', {name: /Submit/i});
    expect(buttonElement).toBeInTheDocument();
})
});
describe("Login Component", () => {
    test("renders Login component", () => {
        render(<MemoryRouter><Login/></MemoryRouter>);
        const buttonElement = screen.getByRole('button', {name: /Logged/i});
        expect(buttonElement).toBeInTheDocument();
    })
});

afterEach(() => {
  cleanup();
});

describe("Home Component", () => {

  // Test 1: Check whether Home component renders
  test("renders Home component successfully", () => {
    render(<Home />);
    expect(
      screen.getByText("Welcome to LearnHub")
    ).toBeInTheDocument();
  });

  // Test 2: Check main heading
  test("renders the main heading", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", {
        name: /welcome to learnhub/i
      })
    ).toBeInTheDocument();
  });

  // Test 3: Check all learning categories
  test("renders all learning categories", () => {
    render(<Home />);

    expect(
      screen.getByText("Web Development")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Mathematics")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Science")
    ).toBeInTheDocument();

    expect(
      screen.getByText("English")
    ).toBeInTheDocument();
  });

  // Test 4: Check search input
  test("renders search input", () => {
    render(<Home />);

    expect(
      screen.getByPlaceholderText(
        /what do you want to learn today/i
      )
    ).toBeInTheDocument();
  });

  // Test 5: Check Search button
  test("renders Search button", () => {
    render(<Home />);

    expect(
      screen.getByRole("button", {
        name: /search/i
      })
    ).toBeInTheDocument();
  });

  // Test 6: Check Start Learning button
  test("renders Start Learning button", () => {
    render(<Home />);

    expect(
      screen.getByRole("button", {
        name: /start learning/i
      })
    ).toBeInTheDocument();
  });

  // Test 7: Check Keep Learning heading
  test("renders Keep Learning heading", () => {
    render(<Home />);

    expect(
      screen.getByText(
        "Keep Learning, Keep Growing!"
      )
    ).toBeInTheDocument();
  });

});



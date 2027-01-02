import App2 from "../App2";
import { render, screen } from "@testing-library/react";

describe("title", () => {
  it("should render title", () => {
    render(<App2 />);
    expect(screen.getByText("Hello World")).toBeInTheDocument();
  });
});

import Container from "./Container";

export default function Section({ tone = "default", className = "", children, ...props }) {
  return (
    <section className={`fx-section ${className}`} data-tone={tone} {...props}>
      <Container>{children}</Container>
    </section>
  );
}

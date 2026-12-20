import AppLayout from "../src/app/(app)/layout";
import HomePage from "../src/app/(app)/page";

export { metadata } from "../src/app/(app)/page";

export default function Home() {
  return (
    <AppLayout>
      <HomePage />
    </AppLayout>
  );
}

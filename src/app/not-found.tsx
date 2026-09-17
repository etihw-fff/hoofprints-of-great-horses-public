import Link from "next/link";

import {
  fallbackActionStyle,
  FallbackScreen,
} from "@/components/ui/fallback-screen/fallback-screen";

export default function NotFound() {
  return (
    <FallbackScreen
      label="404"
      title="Page not found"
      description="The page you are looking for does not exist."
      action={
        <Link href="/" style={fallbackActionStyle}>
          Back to home
        </Link>
      }
    />
  );
}

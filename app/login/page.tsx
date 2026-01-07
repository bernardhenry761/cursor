import { LoginForm } from "@/components/LoginForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = (await searchParams) ?? {};
  const next =
    typeof sp.next === "string" && sp.next.trim() ? sp.next : "/app";

  return <LoginForm nextUrl={next} />;
}


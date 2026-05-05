import { signIn } from "@/shared/auth";
import { Button } from "@/shared/ui/button";
import { GoogleIcon } from "@/shared/ui/icons";

export function SignInWithGoogleButton() {
  return (
    <form
      action={async () => {
        "use server";
        await signIn("google", { redirectTo: "/" });
      }}
    >
      <Button
        type="submit"
        size="lg"
        variant="outline"
        className="w-full gap-3"
      >
        <GoogleIcon className="h-5 w-5" />
        Google 계정으로 계속하기
      </Button>
    </form>
  );
}

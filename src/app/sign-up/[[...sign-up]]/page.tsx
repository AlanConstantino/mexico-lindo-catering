import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <SignUp
        appearance={{
          elements: {
            formButtonPrimary: "bg-[#006341] hover:bg-[#004d31]",
            footerActionLink: "text-[#006341] hover:text-[#004d31]",
          },
        }}
      />
    </div>
  );
}

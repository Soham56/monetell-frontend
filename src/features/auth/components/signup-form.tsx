import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { FieldDescription } from "@/components/ui/field";
import { Skeleton } from "@/components/ui/skeleton";
import { ThreeDMarquee } from "../../../components/ui/3d-marquee";
import { SignIn, SignUp } from "@clerk/clerk-react";
import {
    Tabs,
    TabsContent,
    TabsContents,
    TabsList,
    TabsTrigger,
} from "@/components/animate-ui/components/animate/tabs";

const images = [
    "https://assets.aceternity.com/cloudinary_bkp/3d-card.png",
    "https://assets.aceternity.com/animated-modal.png",
    "https://assets.aceternity.com/animated-testimonials.webp",
    "https://assets.aceternity.com/cloudinary_bkp/Tooltip_luwy44.png",
    "https://assets.aceternity.com/github-globe.png",
    "https://assets.aceternity.com/glare-card.png",
    "https://assets.aceternity.com/layout-grid.png",
    "https://assets.aceternity.com/flip-text.png",
    "https://assets.aceternity.com/hero-highlight.png",
    "https://assets.aceternity.com/carousel.webp",
    "https://assets.aceternity.com/placeholders-and-vanish-input.png",
    "https://assets.aceternity.com/shooting-stars-and-stars-background.png",
    "https://assets.aceternity.com/signup-form.png",
    "https://assets.aceternity.com/cloudinary_bkp/stars_sxle3d.png",
    "https://assets.aceternity.com/spotlight-new.webp",
    "https://assets.aceternity.com/cloudinary_bkp/Spotlight_ar5jpr.png",
    "https://assets.aceternity.com/cloudinary_bkp/Parallax_Scroll_pzlatw_anfkh7.png",
    "https://assets.aceternity.com/tabs.png",
    "https://assets.aceternity.com/cloudinary_bkp/Tracing_Beam_npujte.png",
    "https://assets.aceternity.com/cloudinary_bkp/typewriter-effect.png",
    "https://assets.aceternity.com/glowing-effect.webp",
    "https://assets.aceternity.com/hover-border-gradient.png",
    "https://assets.aceternity.com/cloudinary_bkp/Infinite_Moving_Cards_evhzur.png",
    "https://assets.aceternity.com/cloudinary_bkp/Lamp_hlq3ln.png",
    "https://assets.aceternity.com/macbook-scroll.png",
    "https://assets.aceternity.com/cloudinary_bkp/Meteors_fye3ys.png",
    "https://assets.aceternity.com/cloudinary_bkp/Moving_Border_yn78lv.png",
    "https://assets.aceternity.com/multi-step-loader.png",
    "https://assets.aceternity.com/vortex.png",
    "https://assets.aceternity.com/wobble-card.png",
    "https://assets.aceternity.com/world-map.webp",
];

function AuthSkeleton() {
    return (
        <div className="space-y-6 p-6 items-center">
            <Skeleton className="h-8 w-[98%] mx-auto" />
            <div className="grid grid-cols-2 gap-1 justify-items-center">
                <Skeleton className="h-8 w-[95%] mx-auto" />
                <Skeleton className="h-8 w-[95%] mx-auto" />
            </div>
            <Skeleton className="h-px w-[95%] mx-auto my-8" />
            <div className="space-y-4">
                <Skeleton className="h-8 w-[98%] mx-auto" />
                <Skeleton className="h-8 w-[98%] mx-auto" />
            </div>
        </div>
    );
}

export function SignupForm({
    className,
    ...props
}: React.ComponentProps<"div">) {
    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card className="overflow-hidden p-0">
                <CardContent className="grid p-0 md:grid-cols-2 items-center">
                    <Tabs defaultValue={"signin"}>
                        <TabsList className="mx-auto">
                            <TabsTrigger value="signin">Sign In</TabsTrigger>
                            <TabsTrigger value="signup">Sign Up</TabsTrigger>
                        </TabsList>
                        <TabsContents>
                            <TabsContent value="signin">
                                <SignIn
                                    signUpUrl="/sign-in"
                                    fallback={<AuthSkeleton />}
                                    forceRedirectUrl="/2fa-setup"
                                />
                            </TabsContent>
                            <TabsContent value="signup">
                                <SignUp
                                    signInUrl="/sign-in"
                                    fallback={<AuthSkeleton />}
                                    forceRedirectUrl="/2fa-setup"
                                />
                            </TabsContent>
                        </TabsContents>
                    </Tabs>

                    <div className="bg-muted relative hidden md:block">
                        <ThreeDMarquee images={images} />
                    </div>
                </CardContent>
            </Card>
            <FieldDescription className="px-6 text-center">
                By clicking continue, you agree to our{" "}
                <a href="#">Terms of Service</a> and{" "}
                <a href="#">Privacy Policy</a>.
            </FieldDescription>
        </div>
    );
}

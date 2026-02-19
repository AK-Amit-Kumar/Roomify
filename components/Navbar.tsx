import {Box} from "lucide-react";
import Button from "./ui/Button";
import { useOutletContext } from "react-router";


const Navbar = () => {
    // const isSignedIn = true; // This should be replaced with actual authentication logic
    // const username = "Amit "; // This should be replaced with actual user data
    const { isSignedIn, userName, signIn, signOut} = useOutletContext<AuthContext>()

    /**
     * The function `handleAuthClick` handles sign in and sign out actions based on the current
     * authentication status.
     * @returns The function `handleAuthClick` returns `undefined` in both cases - after signing out
     * and after signing in.
     */
    const handleAuthClick = async () => {
        if(isSignedIn) {
            try {
                await signOut();
            } catch (e) {
                console.error(`Puter sign out failed: ${e}`);
            }

            return;
        }

        try {
            await signIn();
        } catch (e) {
            console.error(`Puter sign In failed: ${e}`);
        }
    };


    return (
        <header className="navbar">
            <nav className="inner">
                <div className="left">
                    <div className="brand">
                        <Box className={"logo"} />

                        <span className="name">
                            Roomify
                        </span>
                    </div>

                    <ul className="links">
                        <a href="#">Product</a>
                        <a href="#">Pricing</a>
                        <a href="#">Community</a>
                        <a href="#">Enterprise</a>
                    </ul>
                </div>

                {/*for authentication of the user*/}
                <div className="actions">
                    {/* wrappign the log in button with a check - whether we are signed in or not*/}
                    {isSignedIn ? (
                        <>
                        <span className="greeting">
                            {userName ? `Hi, ${userName}` : 'Signed In'}
                        </span>

                        <Button size="sm" onClick={handleAuthClick} className="btn">Log Out</Button>
                        </>
                    ) : (
                    <>
                    {/* <button onClick={handleAuthClick}
                    className="login">
                        Log In
                    </button> */}

                    <Button onClick={handleAuthClick} size="sm" variant="ghost">
                        Log In
                    </Button>

                    <a href="#upload"
                    className="cta">
                        Get Started
                    </a>
                    </>
                    
                    )}

                   
                    
                </div>
            </nav>
        </header>
    )
}
export default Navbar

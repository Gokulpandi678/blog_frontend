import { useParams } from "react-router-dom";
import { useSendOtpApi, useVerifyOtpApi } from "../../hooks/api/auth/useAuthMutation";
import { useEffect, useState } from "react";


const VerifyOtp = () => {
    const { email } = useParams();
    const sendOtp = useSendOtpApi();
    const verifyOtp = useVerifyOtpApi();
    const [otp, setOtp] = useState("");

    useEffect(() => {
        sendOtp.mutate({ email });
    }, [email])

    const handleClick = () => {
        verifyOtp.mutate({email, otp});
    }

    return (
        <div>
            <InputField label="Otp" name="otp" onChange={(e) => setOtp(e.target.value)} value={otp}/>
            <Button name="Verify Otp" onClick={handleClick}/>
        </div>
    )
}

export default VerifyOtp;
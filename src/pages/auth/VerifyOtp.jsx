import { useLocation} from "react-router-dom";
import { useSendOtpApi, useVerifyOtpApi } from "../../hooks/api/auth/useAuthMutation";
import { useEffect, useState } from "react";
import InputField from "../../components/common/ui/InputField";
import Button from "../../components/common/ui/Button";

const VerifyOtp = () => {
    const location = useLocation();
    const sendOtp = useSendOtpApi();
    const verifyOtp = useVerifyOtpApi();
    const [otp, setOtp] = useState("");
    const email = location?.state?.email;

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
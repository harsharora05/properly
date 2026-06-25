import { useSignIn } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function SignInScreen() {
    const { signIn, errors, fetchStatus } = useSignIn()
    const router = useRouter()

    const [emailAddress, setEmailAddress] = useState('')
    const [password, setPassword] = useState('')
    const [code, setCode] = useState('')
    const loading = fetchStatus === "fetching"

    const onSignIn = async () => {
        const { error } = await signIn.password(
            {
                emailAddress: emailAddress,
                password,
            }
        )
        if (error) {
            console.log(JSON.stringify(error));
            return;
        }

        if (signIn.status === 'complete') {
            await signIn.finalize({
                // Redirect the user to the home page after signing up
                navigate: ({ session, decorateUrl }) => {
                    if (session?.currentTask) {
                        console.log(session?.currentTask);
                        return;

                    }
                    const url = decorateUrl("/");
                    router.replace(url as any);


                },
            })
        } else if (signIn.status === 'needs_client_trust') {
            const emailCodeFactor = signIn.supportedSecondFactors.find(
                (factor) => factor.strategy === 'email_code',
            )

            if (emailCodeFactor) {
                await signIn.mfa.sendEmailCode()
            }
        } else {
            console.error('Sign-in attempt not complete:', signIn)
        }

    }

    const handleVerify = async () => {
        await signIn.mfa.verifyEmailCode({ code })

        if (signIn.status === 'complete') {
            await signIn.finalize({
                // Redirect the user to the home page after signing up
                navigate: ({ session, decorateUrl }) => {
                    if (session?.currentTask) {
                        console.log(session?.currentTask);
                        return;

                    }
                    const url = decorateUrl("/");
                    router.replace(url as any);


                },
            })
        } else {
            // Check why the sign-in is not complete
            console.error('Sign-in attempt not complete:', signIn)
        }
    }

    // otp vrification after registeration
    if (
        signIn.status === 'needs_client_trust'
    ) {
        return (
            <View className="flex-1 items-center justify-center px-5">
                <View className="h-52 w-full">
                    <Image className="h-full w-full" resizeMode="contain" source={require("../../assets/images/logo.png")}></Image>
                </View>
                <View className="items-center">
                    <Text className="text-3xl text-black font-bold">
                        Verify Account
                    </Text>
                    <Text className="text-gray-500 font-medium text-sm">
                        We have sent a code to {emailAddress}
                    </Text>
                </View>

                <TextInput
                    className="w-full border border-gray-300 rounded-xl px-4 py-4 mt-5"
                    value={code}
                    placeholder="Enter your verification code"
                    placeholderTextColor="#666666"
                    onChangeText={(code) => setCode(code)}
                    keyboardType="number-pad"
                />
                {errors.fields.code && (
                    <Text className="text-red-500">{errors.fields.code.message}</Text>
                )}
                <TouchableOpacity
                    className="w-full py-5 bg-blue-500 mt-5 rounded-2xl"
                    onPress={handleVerify}
                    disabled={loading}
                >
                    {loading ? <ActivityIndicator /> :
                        <Text className="text-white text-center text-xl">Verify</Text>
                    }
                </TouchableOpacity>
                <TouchableOpacity
                    className="w-full mt-2 mx-4"
                    onPress={() => signIn.mfa.sendEmailCode()}
                >
                    <Text className="text-sm text-right text-blue-600">I need a new code</Text>
                </TouchableOpacity>
            </View>
        )
    }

    return (
        <SafeAreaView className="flex-1 bg-white">
            <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
                <View className="flex-1 items-center justify-center px-5">
                    <View className="h-52 w-full">
                        <Image className="h-full w-full" resizeMode="contain" source={require("../../assets/images/logo.png")}></Image>
                    </View>
                    <View className="items-center">
                        <Text className="text-3xl text-black font-bold">
                            Login
                        </Text>
                        <Text className="text-gray-500 font-medium text-sm">
                            Find your dream home.
                        </Text>
                    </View>

                    <View className="w-full  py-1">
                        <TextInput className="border border-gray-300 rounded-xl px-4 py-4" placeholder="Email" value={emailAddress} onChangeText={(emailAddress) => setEmailAddress(emailAddress)} autoCapitalize="none" />
                        {errors.fields.identifier && (
                            <Text className="text-red-500">{errors.fields.identifier.message}</Text>
                        )}
                    </View>
                    <View className="w-full py-1">
                        <TextInput className="border border-gray-300 rounded-xl px-4 py-4" placeholder="Password" secureTextEntry value={password} onChangeText={(password) => setPassword(password)} />
                        {errors.fields.password && (
                            <Text className="text-red-500">{errors.fields.password.message}</Text>
                        )}
                    </View>
                    <TouchableOpacity className="w-full py-5 bg-blue-500 mt-5 rounded-2xl" onPress={onSignIn}>
                        {loading ? <ActivityIndicator /> :
                            <Text className="text-white text-center text-xl">Login</Text>
                        }
                    </TouchableOpacity>
                    <View className="flex-row mt-5">
                        <Text className="text-gray-500">Don't have an account?</Text>
                        <Link href={"/(auth)/sign-up"} > <Text className="text-blue-500">Sign Up</Text> </Link>
                    </View>
                </View>

            </ScrollView >
        </SafeAreaView >
    )
}

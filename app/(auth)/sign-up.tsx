import { useAuth, useSignUp } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignUpScreen() {
    const { signUp, errors, fetchStatus } = useSignUp()
    const { isSignedIn } = useAuth()
    const router = useRouter()

    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [emailAddress, setEmailAddress] = useState('')
    const [password, setPassword] = useState('')
    const [code, setCode] = useState('')

    const loading = fetchStatus === 'fetching'

    if (signUp.status === 'complete' || isSignedIn) {
        return null
    }

    const onSignUp = async () => {
        const { error } = await signUp.password(
            {
                emailAddress: emailAddress,
                password,
                firstName,
                lastName
            }
        )
        if (error) {
            console.log(JSON.stringify(error));
            return;
        }

        if (!error) await signUp.verifications.sendEmailCode();
    }

    const handleVerify = async () => {
        await signUp.verifications.verifyEmailCode({
            code,
        })
        if (signUp.status === 'complete') {
            await signUp.finalize({
                // Redirect the user to the home page after signing up
                navigate: ({ decorateUrl }) => {
                    const url = decorateUrl("/");
                    router.replace(url as any);


                },
            })
        } else {
            // Check why the sign-up is not complete
            console.error('Sign-up attempt not complete:', signUp)
        }
    }

    // otp vrification after registeration
    if (
        signUp.status === 'missing_requirements' &&
        signUp.unverifiedFields.includes('email_address') &&
        signUp.missingFields.length === 0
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
                    onPress={() => signUp.verifications.sendEmailCode()}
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
                            Create Account
                        </Text>
                        <Text className="text-gray-500 font-medium text-sm">
                            Find your dream home.
                        </Text>
                    </View>


                    <View className="flex-row gap-2 w-full py-1 mt-5">
                        <TextInput className="flex-1 border border-gray-300 rounded-xl px-4 py-4" placeholder="First Name" autoCapitalize="words" value={firstName} onChangeText={(firstName) => setFirstName(firstName)} />

                        <TextInput className="flex-1 border border-gray-300 rounded-xl px-4 py-4" placeholder="Last Name" autoCapitalize="words" value={lastName} onChangeText={(lastName) => setLastName(lastName)} />
                        {errors.fields.firstName && (
                            <Text className="text-red-500">{errors.fields.firstName.message}</Text>
                        )}
                        {errors.fields.lastName && (
                            <Text className="text-red-500">{errors.fields.lastName.message}</Text>
                        )}
                    </View>
                    <View className="w-full  py-1">
                        <TextInput className="border border-gray-300 rounded-xl px-4 py-4" placeholder="Email" value={emailAddress} onChangeText={(emailAddress) => setEmailAddress(emailAddress)} autoCapitalize="none" />
                        {errors.fields.emailAddress && (
                            <Text className="text-red-500">{errors.fields.emailAddress.message}</Text>
                        )}
                    </View>
                    <View className="w-full py-1">
                        <TextInput className="border border-gray-300 rounded-xl px-4 py-4" placeholder="Password" secureTextEntry value={password} onChangeText={(password) => setPassword(password)} />
                        {errors.fields.password && (
                            <Text className="text-red-500">{errors.fields.password.message}</Text>
                        )}
                    </View>
                    <TouchableOpacity disabled={loading} onPress={() => onSignUp()} className="w-full py-5 bg-blue-500 mt-5 rounded-2xl">
                        {loading ? <ActivityIndicator /> :
                            <Text className="text-white text-center text-xl">Register</Text>
                        }
                    </TouchableOpacity>
                    <View className="flex-row mt-5">
                        <Text className="text-gray-500">Have an account?</Text>
                        <Link href={"/(auth)/sign-in"}>
                            <Text className="text-blue-500"> Sign In</Text>
                        </Link>

                    </View>
                </View>
            </ScrollView >
        </SafeAreaView >
    )
}
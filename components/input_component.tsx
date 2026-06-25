import { Text, TextInput, View } from "react-native";

interface InputProps {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    keyboardType?: any;
}

export function Input({
    label,
    value,
    onChangeText,
    keyboardType,
}: InputProps) {
    return (
        <View className="mt-4">
            <Text className="font-semibold mb-2">
                {label}
            </Text>

            <TextInput
                value={value}
                onChangeText={onChangeText}
                keyboardType={keyboardType}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-gray-900"
            />
        </View>
    );
}
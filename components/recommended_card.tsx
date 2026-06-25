import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useSavedProperty } from "../hooks/useSavedProperty";
import { Properties } from "../types";

export function RecommendedCard({ property }: { property: Properties }) {
    const router = useRouter();
    const { isSaved, saveLoading, toggleSave } = useSavedProperty(property.id);

    return (
        <TouchableOpacity
            onPress={() => router.push(`/(root)/property/${property.id}`)}
            activeOpacity={0.9}
            className="bg-white rounded-3xl mb-5 overflow-hidden"
            style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.06,
                shadowRadius: 8,
                elevation: 2,
            }}
        >

            <View className="relative">
                <Image
                    source={{ uri: property.images?.[0] }}
                    className="w-full h-52"
                    style={{
                        opacity: property.is_sold ? 0.75 : 1,
                    }}
                    resizeMode="cover"
                />


                {property.is_sold && (
                    <View
                        className="absolute top-3 left-3 flex-row items-center px-3 py-1.5 rounded-full"
                        style={{
                            backgroundColor: "#DC2626",
                        }}
                    >
                        <Ionicons
                            name="checkmark-circle"
                            size={14}
                            color="white"
                        />

                        <Text
                            className="text-white text-xs font-bold ml-1"
                            style={{
                                letterSpacing: 0.5,
                            }}
                        >
                            SOLD
                        </Text>
                    </View>
                )}


                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => toggleSave()}
                    className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full items-center justify-center"
                    style={{
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 4,
                        elevation: 3,
                    }}
                >
                    <Ionicons
                        name={isSaved ? "heart" : "heart-outline"}
                        size={20}
                        color={isSaved ? "#EF4444" : "#4B5563"}
                    />
                </TouchableOpacity>
            </View>


            <View className="p-4">
                {/* Title + Price */}
                <View className="flex-row justify-between items-start">
                    <Text
                        numberOfLines={1}
                        className="text-lg font-bold text-gray-900 flex-1"
                    >
                        {property.title}
                    </Text>

                    <Text className="text-blue-600 font-bold text-lg ml-3">
                        ₹{property.price.toLocaleString()}
                    </Text>
                </View>

                {/* Location */}
                <View className="flex-row items-center mt-2">
                    <Ionicons
                        name="location-outline"
                        size={14}
                        color="#6B7280"
                    />

                    <Text
                        numberOfLines={1}
                        className="text-gray-500 text-sm ml-1"
                    >
                        {property.city}
                    </Text>
                </View>


                <Text
                    numberOfLines={2}
                    className="text-gray-500 text-sm mt-3"
                >
                    {property.description}
                </Text>

                <View className="flex-row mt-4 pt-3 border-t border-gray-100 justify-between">
                    <View className="flex-row items-center">
                        <Ionicons
                            name="bed-outline"
                            size={16}
                            color="#6B7280"
                        />
                        <Text className="text-gray-600 text-sm ml-1">
                            {property.bedrooms} Beds
                        </Text>
                    </View>

                    <View className="flex-row items-center">
                        <Ionicons
                            name="water-outline"
                            size={16}
                            color="#6B7280"
                        />
                        <Text className="text-gray-600 text-sm ml-1">
                            {property.bathrooms} Baths
                        </Text>
                    </View>

                    <View className="flex-row items-center">
                        <Ionicons
                            name="resize-outline"
                            size={16}
                            color="#6B7280"
                        />
                        <Text className="text-gray-600 text-sm ml-1">
                            {property.area_sqft} sqft
                        </Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
}
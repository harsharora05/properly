import { useSavedProperty } from "@/hooks/useSavedProperty";
import { useSupabase } from "@/hooks/useSupabase";
import { supabase } from "@/lib/supabase";
import { useUserStore } from "@/store/userStore";
import { Properties } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function PropertyDetails() {

    const { id } = useLocalSearchParams<{ id: string }>();
    const [property, setProperty] = useState<Properties | null>(null);
    const [loading, setLoading] = useState(true);
    const [isFavorite, setIsFavorite] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const router = useRouter();
    const { isAdmin } = useUserStore();
    const { isSaved, toggleSave } = useSavedProperty(id);
    const [expanded, setExpanded] = useState(false);
    const authSupabase = useSupabase();



    useEffect(() => {
        fetchProperty();
    }, [id]);
    const fetchProperty = async () => {
        const { data } = await supabase
            .from("properties")
            .select("*")
            .eq("id", id)
            .single();
        setProperty(data);
        setLoading(false);
    };


    const handleDelete = () => {
        Alert.alert("Delete Property", "Are you sure?", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Delete",
                style: "destructive",
                onPress: async () => {
                    await authSupabase.from("properties").delete().eq("id", id);
                    router.replace("/(root)/(tabs)");
                },
            },
        ]);
    };

    const handleMarkSold = () => {
        Alert.alert("Mark as Sold", "Are you sure?", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Mark Sold",
                onPress: async () => {
                    await authSupabase
                        .from("properties")
                        .update({ is_sold: true })
                        .eq("id", id);
                    setProperty((prev) => (prev ? { ...prev, is_sold: true } : prev));
                },
            },
        ]);
    };
    if (loading) {
        return (
            <View className="flex-1 items-center justify-center bg-white">
                <ActivityIndicator size="large" color="#2563EB" />
            </View>
        );
    }

    if (!property) {
        return (
            <View className="flex-1 items-center justify-center bg-white">
                <Text className="text-gray-500">Property not found</Text>
            </View>
        );
    }

    const isLongDesc = (property.description?.length ?? 0) > 150;
    const displayDesc =
        expanded || !isLongDesc
            ? property.description
            : property.description?.slice(0, 150) + "...";

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="relative">
                <FlatList
                    data={property.images}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item, index) => index.toString()}
                    onMomentumScrollEnd={(event) => {
                        const index = Math.round(
                            event.nativeEvent.contentOffset.x /
                            event.nativeEvent.layoutMeasurement.width
                        );

                        setActiveIndex(index);
                    }}
                    renderItem={({ item }) => (
                        <Image
                            source={{ uri: item }}
                            className="w-screen h-80"
                            resizeMode="cover"
                        />
                    )}
                />

                {/* Back Button */}
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="absolute top-14 left-5 w-11 h-11 bg-white rounded-full items-center justify-center"
                >
                    <Ionicons
                        name="arrow-back"
                        size={22}
                        color="black"
                    />
                </TouchableOpacity>

                {/* Favorite Button */}
                <TouchableOpacity
                    onPress={() => toggleSave()}
                    className="absolute top-14 right-5 w-11 h-11 bg-white rounded-full items-center justify-center"
                >
                    <Ionicons
                        name={isSaved ? "heart" : "heart-outline"}
                        size={22}
                        color={isSaved ? "#EF4444" : "#374151"}
                    />
                </TouchableOpacity>

                {/* Image Counter */}
                <View className="absolute bottom-5 right-5 bg-black/50 px-3 py-1 rounded-full">
                    <Text className="text-white text-xs">
                        {activeIndex + 1}/{property.images.length}
                    </Text>
                </View>
            </View>


            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingBottom: 120,
                }}
            >
                <View className="px-5 pt-5">
                    {/* Price */}
                    <Text className="text-blue-600 text-3xl font-bold">
                        ₹{property!.price.toLocaleString()}
                    </Text>

                    {/* Title */}
                    <Text className="text-2xl font-bold text-gray-900 mt-2">
                        {property!.title}
                    </Text>

                    {/* Location */}
                    <View className="flex-row items-center mt-2">
                        <Ionicons
                            name="location-outline"
                            size={16}
                            color="#6B7280"
                        />
                        <Text className="text-gray-500 ml-1">
                            {property!.city}
                        </Text>
                    </View>

                    {/* Stats */}
                    <View className="flex-row justify-between mt-6">
                        <View className="items-center flex-1 bg-gray-50 py-4 rounded-2xl mr-2">
                            <Ionicons name="bed-outline" size={22} color="#2563EB" />
                            <Text className="font-bold mt-2">
                                {property!.bedrooms}
                            </Text>
                            <Text className="text-gray-500 text-xs">
                                Bedrooms
                            </Text>
                        </View>

                        <View className="items-center flex-1 bg-gray-50 py-4 rounded-2xl mx-1">
                            <Ionicons name="water-outline" size={22} color="#2563EB" />
                            <Text className="font-bold mt-2">
                                {property!.bathrooms}
                            </Text>
                            <Text className="text-gray-500 text-xs">
                                Bathrooms
                            </Text>
                        </View>

                        <View className="items-center flex-1 bg-gray-50 py-4 rounded-2xl ml-2">
                            <Ionicons name="resize-outline" size={22} color="#2563EB" />
                            <Text className="font-bold mt-2">
                                {property!.area_sqft}
                            </Text>
                            <Text className="text-gray-500 text-xs">
                                Sq Ft
                            </Text>
                        </View>
                    </View>

                    {/* Description */}
                    <View className="mt-8">
                        <Text className="text-base font-bold text-gray-900 mb-2">
                            Description
                        </Text>
                        <Text className="text-gray-500 text-sm leading-6 mb-1">
                            {displayDesc}
                        </Text>
                        {isLongDesc && (
                            <TouchableOpacity onPress={() => setExpanded(!expanded)}>
                                <Text className="text-blue-600 text-sm font-medium mb-5">
                                    {expanded ? "Show less" : "Read more"}
                                </Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>

                {isAdmin && (
                    <View className="mx-5 mt-6">

                        <View className="flex-row">
                            <TouchableOpacity
                                onPress={handleMarkSold}
                                className="flex-1 bg-amber-500 py-4 rounded-2xl flex-row items-center justify-center mr-2"
                            >
                                <Ionicons
                                    name="checkmark-circle-outline"
                                    size={18}
                                    color="white"
                                />

                                <Text className="text-white font-semibold ml-2">
                                    Mark Sold
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={handleDelete}
                                className="flex-1 bg-red-600 py-4 rounded-2xl flex-row items-center justify-center ml-2"
                            >
                                <Ionicons
                                    name="trash-outline"
                                    size={18}
                                    color="white"
                                />

                                <Text className="text-white font-semibold ml-2">
                                    Delete
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            </ScrollView>

            {/* Bottom CTA */}
            <View
                className="absolute bottom-3 left-0 right-0 bg-white px-5 py-4 border-t border-gray-100"
            >
                <TouchableOpacity
                    className="bg-blue-600 py-4 rounded-2xl items-center"
                >
                    <Text className="text-white font-bold text-base">
                        Contact Owner
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
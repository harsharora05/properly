import { FeaturedCard } from "@/components/featured_card";
import { RecommendedCard } from "@/components/recommended_card";
import { supabase } from "@/lib/supabase";
import { Properties } from "@/types";
import { useUser } from "@clerk/expo";
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {


    const [isLoading, setLoading] = useState(false);
    const [recommended, setRecommended] = useState<Properties[]>([]);
    const [featured, setFeatured] = useState<Properties[]>([]);
    const { user } = useUser();
    const router = useRouter();


    const getProperties = async () => {
        try {
            setLoading(true);

            const { data: featuredData, error: featuredError } = await supabase
                .from('properties')
                .select('*')
                .eq('is_featured', true)
                .order('created_at', { ascending: false });

            if (featuredError) throw featuredError;

            const { data: recommendedData, error: recommendedError } = await supabase
                .from('properties')
                .select('*')
                .eq('is_featured', false)
                .order('created_at', { ascending: false });

            if (recommendedError) throw recommendedError;

            setFeatured(featuredData ?? []);
            setRecommended(recommendedData ?? []);
        } catch (error) {
            console.error('Error fetching properties:', error);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(
            () => {
                getProperties();
            }, []
        ));

    if (isLoading) {
        return <SafeAreaView className="flex-1 justify-center">
            <ActivityIndicator color="blue" size="large" />
        </SafeAreaView>
    }
    return (
        <SafeAreaView>
            <FlatList data={recommended}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ padding: 20, gap: 10 }}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={
                    <View>
                        <View className="flex-row items-center justify-between pr-5 pt-4 pb-5">
                            <Image source={require("../../../assets/images/logo2.png")} resizeMode="contain" style={{ width: 90, height: 50 }} />
                            <View className="items-end">
                                <Text>
                                    Hello 👋
                                </Text>

                                <Text className="text-gray-900 text-base font-bold">
                                    {user?.firstName ?? "User"}
                                </Text>
                            </View>

                        </View>

                        <TouchableOpacity
                            onPress={() => router.push("/(root)/(tabs)/search")}
                            className="mx-5 mb-6 flex-row items-center bg-white rounded-2xl px-4 py-3 gap-3"
                            style={{
                                shadowColor: "#000",
                                shadowOffset: { width: 0, height: 1 },
                                shadowOpacity: 0.06,
                                shadowRadius: 6,
                                elevation: 2,
                            }}
                        >
                            <Ionicons name="search-outline" size={18} color="#9CA3AF" />
                            <Text className="text-gray-400 text-sm flex-1">
                                Search properties, cities...
                            </Text>
                            <TouchableOpacity
                                onPress={() =>
                                    router.push("/(root)/(tabs)/search?openFilters=true")
                                }
                                className="w-8 h-8 bg-blue-600 rounded-xl items-center justify-center"
                            >
                                <Ionicons name="options-outline" size={15} color="white" />
                            </TouchableOpacity>
                        </TouchableOpacity>

                        {/* Featured Section */}
                        <View className="mb-6">
                            <Text className="text-gray-900 text-lg font-bold px-5 mb-4">
                                Featured
                            </Text>


                            <FlatList
                                data={featured}
                                keyExtractor={(item) => item.id}
                                renderItem={({ item }) => <FeaturedCard property={item} />}
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={{ paddingHorizontal: 20, gap: 12, }}
                                ListEmptyComponent={!isLoading ? (
                                    <View className="items-center py-10">
                                        <Text className="text-gray-400">No Featured Properties Found</Text>
                                    </View>
                                ) : null}
                            />
                        </View>

                        <Text className="text-lg font-bold px-5 mb-4">
                            Recommended
                        </Text>
                    </View>
                }
                ListEmptyComponent={!isLoading ? (
                    <View className="items-center py-10">
                        <Text className="text-gray-400">No Properties Found</Text>
                    </View>
                ) : null}
                renderItem={({ item }) => <View className="px-5">
                    <RecommendedCard property={item} />
                </View>}
            />
        </SafeAreaView>

    )
}
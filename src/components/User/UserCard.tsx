import { Text, View } from "react-native";
import { User } from "../../types/userTypes";

type UserCardProps = {
  user: User;
};

function UserCard({ user }: UserCardProps) {
  return (
    <View className="bg-white shadow-sm border border-slate-200 rounded-3xl mb-4 overflow-hidden">
      <View className="bg-black px-5 py-5">
        <Text className="text-white text-lg font-semibold">{user.name}</Text>
        <Text className="text-slate-300 text-sm mt-1">@{user.username}</Text>
      </View>

      <View className="p-5 space-y-4 bg-slate-50">
        <View className="rounded-3xl bg-white p-4 border border-slate-200">
          <Text className="text-slate-500 text-xs uppercase tracking-[0.15em] font-semibold mb-2">Contact</Text>
          <Text className="text-slate-900 font-semibold">{user.email}</Text>
          <Text className="text-slate-600">{user.phone}</Text>
          <Text className="text-slate-600">{user.website}</Text>
        </View>

        <View className="rounded-3xl bg-white p-4 border border-slate-200">
          <Text className="text-slate-500 text-xs uppercase tracking-[0.15em] font-semibold mb-2">Company</Text>
          <Text className="text-slate-900 font-semibold">{user.company.name}</Text>
          <Text className="text-slate-600 italic mt-1">"{user.company.catchPhrase}"</Text>
          <Text className="text-slate-600 mt-1">{user.company.bs}</Text>
        </View>

        <View className="rounded-3xl bg-white p-4 border border-slate-200">
          <Text className="text-slate-500 text-xs uppercase tracking-[0.15em] font-semibold mb-2">Address</Text>
          <Text className="text-slate-900 font-semibold">{user.address.street}, {user.address.suite}</Text>
          <Text className="text-slate-600">{user.address.city}, {user.address.zipcode}</Text>
        </View>
      </View>
    </View>
  );
}
export default UserCard;
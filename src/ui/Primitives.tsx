import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, Eye, EyeOff } from "lucide-react-native";
import { colors as c } from "./theme";

export function Action({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  busy = false,
  icon: Icon,
}: {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "quiet" | "danger";
  disabled?: boolean;
  busy?: boolean;
  icon?: React.ComponentType<{ size?: number; color?: string }>;
}) {
  const foreground =
    variant === "primary" || variant === "danger" ? c.surface : c.primary;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || busy, busy }}
      disabled={disabled || busy}
      onPress={onPress}
      android_ripple={{ color: c.primarySoft }}
      style={({ pressed }) => [
        ui.button,
        {
          backgroundColor:
            variant === "primary"
              ? c.primary
              : variant === "danger"
                ? c.error
                : variant === "secondary"
                  ? c.primarySoft
                  : "transparent",
          opacity: disabled || busy ? 0.55 : pressed ? 0.8 : 1,
        },
      ]}
    >
      {busy ? (
        <ActivityIndicator color={foreground} />
      ) : Icon ? (
        <Icon size={20} color={foreground} />
      ) : null}
      <Text style={[ui.buttonText, { color: foreground }]}>{title}</Text>
    </Pressable>
  );
}
export function Header({
  title,
  onBack,
  action,
}: {
  title: string;
  onBack?: () => void;
  action?: React.ReactNode;
}) {
  return (
    <View style={ui.header}>
      {onBack && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={onBack}
          style={ui.iconButton}
        >
          <ArrowLeft size={24} color={c.primary} />
        </Pressable>
      )}
      <Text
        accessibilityRole="header"
        style={[ui.title, { fontSize: 22, flex: 1 }]}
      >
        {title}
      </Text>
      {action}
    </View>
  );
}
export function Screen({
  children,
  title,
  onBack,
}: {
  children: React.ReactNode;
  title?: string;
  onBack?: () => void;
}) {
  return (
    <SafeAreaView style={ui.page}>
      {title && <Header title={title} onBack={onBack} />}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={ui.content}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
export function Field({
  label,
  hint,
  error,
  password = false,
  ...props
}: TextInputProps & {
  label: string;
  hint?: string;
  error?: string;
  password?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ gap: 8 }}>
      <Text style={ui.label}>{label}</Text>
      <View
        style={[
          ui.inputWrap,
          focused && { borderColor: c.primary, borderWidth: 1.5 },
          !!error && { borderColor: c.error },
        ]}
      >
        <TextInput
          {...props}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          accessibilityLabel={label}
          accessibilityHint={error || hint}
          style={[
            ui.input,
            props.multiline && { minHeight: 112, textAlignVertical: "top" },
            props.style,
          ]}
          placeholderTextColor={c.muted}
          secureTextEntry={password ? !visible : props.secureTextEntry}
        />
        {password && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={visible ? "Hide password" : "Show password"}
            onPress={() => setVisible(!visible)}
            style={ui.iconButton}
          >
            {visible ? (
              <EyeOff color={c.muted} size={21} />
            ) : (
              <Eye color={c.muted} size={21} />
            )}
          </Pressable>
        )}
      </View>
      {!!error ? (
        <Text accessibilityLiveRegion="polite" style={ui.error}>
          {error}
        </Text>
      ) : hint ? (
        <Text style={ui.muted}>{hint}</Text>
      ) : null}
    </View>
  );
}
export function EmptyState({
  title,
  message,
  action,
}: {
  title: string;
  message: string;
  action?: React.ReactNode;
}) {
  return (
    <View style={[ui.card, { paddingVertical: 28 }]}>
      <Text accessibilityRole="header" style={ui.heading}>{title}</Text>
      <Text style={ui.body}>{message}</Text>
      {action}
    </View>
  );
}
export const ui = StyleSheet.create({
  page: { flex: 1, backgroundColor: c.background },
  content: { padding: 20, gap: 20, paddingBottom: 40 },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
    backgroundColor: c.surface,
  },
  title: { fontSize: 28, fontWeight: "700", color: c.primary },
  heading: { fontSize: 21, fontWeight: "700", color: c.text },
  body: { fontSize: 16, lineHeight: 24, color: c.text },
  muted: { fontSize: 14, lineHeight: 21, color: c.muted },
  label: { fontSize: 16, fontWeight: "600", color: c.text },
  error: { fontSize: 14, lineHeight: 21, color: c.error },
  card: { backgroundColor: c.surface, padding: 20, borderRadius: 18, gap: 12 },
  button: {
    minHeight: 48,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  buttonText: { fontSize: 16, fontWeight: "600", textAlign: "center" },
  iconButton: {
    minWidth: 48,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  inputWrap: {
    borderWidth: 1,
    borderColor: c.border,
    borderRadius: 12,
    backgroundColor: c.surface,
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    minHeight: 52,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 17,
    color: c.text,
  },
  menuRow: {
    minHeight: 64,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: c.border,
  },
});

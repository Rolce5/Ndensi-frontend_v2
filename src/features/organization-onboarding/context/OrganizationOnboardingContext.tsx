import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import { ActivityIndicator, View } from "react-native";

import { useAuth } from "@/providers/AuthProvider";
import type {
    CountryOption,
    OrganizationDetails,
    ProviderDraft,
    ProviderType,
    VerificationDraft,
} from "../types/organization.types";

interface ContextValue {
  organization: OrganizationDetails;
  setOrganization: React.Dispatch<React.SetStateAction<OrganizationDetails>>;
  organizationId: string | null;
  setOrganizationId: React.Dispatch<React.SetStateAction<string | null>>;

  services: ProviderType[];
  toggleService: (service: ProviderType) => void;

  providers: ProviderDraft[];
  updateProviderName: (type: ProviderType, name: string) => void;
  createdProviderIds: Partial<Record<ProviderType, string>>;
  setCreatedProviderId: (type: ProviderType, id: string) => void;

  verification: VerificationDraft;
  setVerification: React.Dispatch<React.SetStateAction<VerificationDraft>>;
  verificationId: string | null;
  setVerificationId: React.Dispatch<React.SetStateAction<string | null>>;
  uploadedDocumentUris: string[];
  markDocumentUploaded: (uri: string) => void;

  countries: CountryOption[];
  reset: () => void;
}

const initialOrganization: OrganizationDetails = {
  name: "",
  registrationNumber: "",
  countryId: "",
  locationId: undefined,
};

const initialVerification: VerificationDraft = {
  providerType: undefined,
  verificationType: undefined,
  documents: [],
};

const STORAGE_PREFIX = "@ndensi/organization-onboarding";

type SavedOnboardingDraft = {
  organization: OrganizationDetails;
  organizationId: string | null;
  services: ProviderType[];
  providers: ProviderDraft[];
  createdProviderIds: Partial<Record<ProviderType, string>>;
  verification: VerificationDraft;
  verificationId: string | null;
  uploadedDocumentUris: string[];
};

const OrganizationOnboardingContext = createContext<ContextValue | null>(null);

interface ProviderProps {
  children: React.ReactNode;
  countries?: CountryOption[];
}

export function OrganizationOnboardingProvider({
  children,
  countries = [],
}: ProviderProps) {
  const { user } = useAuth();
  const storageKey = user?.id ? `${STORAGE_PREFIX}/${user.id}` : null;
  const [isReady, setIsReady] = useState(false);
  const [organization, setOrganization] =
    useState<OrganizationDetails>(initialOrganization);
  const [organizationId, setOrganizationId] = useState<string | null>(null);

  const [services, setServices] = useState<ProviderType[]>([]);
  const [providers, setProviders] = useState<ProviderDraft[]>([]);
  const [createdProviderIds, setCreatedProviderIds] = useState<
    Partial<Record<ProviderType, string>>
  >({});
  const [verification, setVerification] =
    useState<VerificationDraft>(initialVerification);
  const [verificationId, setVerificationId] = useState<string | null>(null);
  const [uploadedDocumentUris, setUploadedDocumentUris] = useState<string[]>(
    [],
  );

  useEffect(() => {
    let active = true;

    async function restoreDraft() {
      try {
        const saved = storageKey
          ? await AsyncStorage.getItem(storageKey)
          : null;

        if (!active) return;

        if (saved) {
          const draft = JSON.parse(saved) as SavedOnboardingDraft;
          setOrganization(draft.organization ?? initialOrganization);
          setOrganizationId(draft.organizationId ?? null);
          setServices(draft.services ?? []);
          setProviders(draft.providers ?? []);
          setCreatedProviderIds(draft.createdProviderIds ?? {});
          setVerification(draft.verification ?? initialVerification);
          setVerificationId(draft.verificationId ?? null);
          setUploadedDocumentUris(draft.uploadedDocumentUris ?? []);
        }
      } catch (error) {
        console.error("Failed to restore organization onboarding:", error);
      } finally {
        if (active) setIsReady(true);
      }
    }

    void restoreDraft();

    return () => {
      active = false;
    };
  }, [storageKey]);

  useEffect(() => {
    if (!isReady || !storageKey) return;
    const draftStorageKey = storageKey;

    async function persistDraft() {
      try {
        if (!organizationId) {
          await AsyncStorage.removeItem(draftStorageKey);
          return;
        }

        const draft: SavedOnboardingDraft = {
          organization,
          organizationId,
          services,
          providers,
          createdProviderIds,
          verification,
          verificationId,
          uploadedDocumentUris,
        };
        await AsyncStorage.setItem(draftStorageKey, JSON.stringify(draft));
      } catch (error) {
        console.error("Failed to save organization onboarding:", error);
      }
    }

    void persistDraft();
  }, [
    createdProviderIds,
    isReady,
    organization,
    organizationId,
    providers,
    services,
    storageKey,
    uploadedDocumentUris,
    verification,
    verificationId,
  ]);

  const toggleService = useCallback(
    (service: ProviderType) => {
      setServices((current) => {
        const exists = current.includes(service);

        const next = exists
          ? current.filter((item) => item !== service)
          : [...current, service];

        setProviders(
          next.map((type) => {
            const existing = providers.find(
              (provider) => provider.providerType === type,
            );

            return (
              existing ?? {
                providerType: type,
                displayName: "",
              }
            );
          }),
        );

        return next;
      });
    },
    [providers],
  );

  function updateProviderName(type: ProviderType, name: string) {
    setProviders((current) =>
      current.map((provider) =>
        provider.providerType === type
          ? { ...provider, displayName: name }
          : provider,
      ),
    );
  }

  function setCreatedProviderId(type: ProviderType, id: string) {
    setCreatedProviderIds((current) => ({ ...current, [type]: id }));
  }

  function markDocumentUploaded(uri: string) {
    setUploadedDocumentUris((current) =>
      current.includes(uri) ? current : [...current, uri],
    );
  }

  function reset() {
    setOrganization(initialOrganization);
    setOrganizationId(null);
    setServices([]);
    setProviders([]);
    setCreatedProviderIds({});
    setVerification(initialVerification);
    setVerificationId(null);
    setUploadedDocumentUris([]);
  }

  const value = useMemo(
    () => ({
      organization,
      setOrganization,
      organizationId,
      setOrganizationId,
      services,
      toggleService,
      providers,
      updateProviderName,
      createdProviderIds,
      setCreatedProviderId,
      verification,
      setVerification,
      verificationId,
      setVerificationId,
      uploadedDocumentUris,
      markDocumentUploaded,
      countries,
      reset,
    }),
    [
      organization,
      organizationId,
      services,
      providers,
      createdProviderIds,
      verification,
      verificationId,
      uploadedDocumentUris,
      countries,
      toggleService,
    ],
  );

  return (
    <OrganizationOnboardingContext.Provider value={value}>
      {isReady ? (
        children
      ) : (
        <View className="flex-1 items-center justify-center bg-paper">
          <ActivityIndicator />
        </View>
      )}
    </OrganizationOnboardingContext.Provider>
  );
}

export function useOrganizationOnboarding() {
  const context = useContext(OrganizationOnboardingContext);

  if (!context) {
    throw new Error(
      "useOrganizationOnboarding must be used inside OrganizationOnboardingProvider",
    );
  }

  return context;
}

export async function hasSavedOrganizationOnboarding(userId: string) {
  const saved = await AsyncStorage.getItem(`${STORAGE_PREFIX}/${userId}`);

  if (!saved) return false;

  try {
    const draft = JSON.parse(saved) as SavedOnboardingDraft;
    return Boolean(draft.organizationId);
  } catch {
    return false;
  }
}

export async function clearSavedOrganizationOnboarding(
  userId: string | undefined,
) {
  if (!userId) return;

  await AsyncStorage.removeItem(`${STORAGE_PREFIX}/${userId}`);
}

import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';
import { Flowers } from '../interfaces/flowers';
import { FlowersDestacado } from '../interfaces/flowersDestacado';
import { CategoryFlowers } from '../interfaces/categoryFlowers';

@Injectable({
    providedIn: 'root',
})
export class FlowersService {
    private readonly supabase: SupabaseClient;

    constructor() {
        this.supabase = createClient(
            environment.SUPABASE_URL,
            environment.SUPABASE_PUBLISHABLE_KEY
        );
    }

    async obtenerFlowers(): Promise<Flowers[]> {
        const { data, error } = await this.supabase
            .from('flowers')
            .select('*')
            .eq('destacado', false)
            ;

        if (error) {
            throw new Error(`Error al consultar flowers: ${error.message}`);
        }

        return (data ?? []) as Flowers[];
    }
    async obtenerCategoryFlowers(): Promise<CategoryFlowers[]> {
        const { data, error } = await this.supabase
            .from('flowers')
            .select('category')
            .eq('destacado', false)

        if (error) {
            throw new Error(`Error al consultar category for flowers: ${error.message}`);
        }
        return (data ?? []) as CategoryFlowers[];
    }
    async obtenerFlowersDestacadas(): Promise<FlowersDestacado[]> {
        const { data, error } = await this.supabase
            .from('flowers')
            .select('*')
            .eq('destacado', true)

        if (error) {
            throw new Error(`Error al consultar flowers destacadas: ${error.message}`);
        }
        return (data ?? []) as FlowersDestacado[];
    }

}
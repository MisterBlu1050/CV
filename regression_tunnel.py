import numpy as np
import plotly.graph_objects as go
import scipy.stats as stats
from ipywidgets import interact, FloatSlider, VBox, HBox, Layout

def interactive_regression_visualization():
    """
    Visualisation 3D interactive de la régression linéaire simple.
    Utilise go.FigureWidget pour une mise à jour fluide dans Google Colab.
    """

    # --- 1. Initialisation des paramètres et données ---
    beta0_init = 2.0
    beta1_init = 1.0
    sigma_init = 1.0

    # Génération initiale
    np.random.seed(42)
    n_points = 50
    x_data = np.linspace(0, 10, n_points)
    noise = np.random.normal(0, sigma_init, n_points)
    y_data = beta0_init + beta1_init * x_data + noise

    # Calcul initial de la surface
    grid_size = 50
    x_vals = np.linspace(0, 10, grid_size)
    y_center_start = beta0_init
    y_center_end = beta0_init + beta1_init * 10
    # Plage Y initiale
    y_min = min(y_data.min(), y_center_start, y_center_end) - 3*sigma_init
    y_max = max(y_data.max(), y_center_start, y_center_end) + 3*sigma_init
    y_vals = np.linspace(y_min, y_max, grid_size)
    X_mesh, Y_mesh = np.meshgrid(x_vals, y_vals)
    Mu_mesh = beta0_init + beta1_init * X_mesh
    Z_mesh = stats.norm.pdf(Y_mesh, loc=Mu_mesh, scale=sigma_init)

    # Droite de régression initiale (Crête)
    z_ridge = stats.norm.pdf(0, loc=0, scale=sigma_init)
    x_line = np.linspace(0, 10, 100)
    y_line = beta0_init + beta1_init * x_line
    z_line = np.full_like(x_line, z_ridge)

    # --- 2. Création de la FigureWidget ---
    fig = go.FigureWidget()

    # Trace 0: La Surface (Le Tunnel)
    fig.add_trace(go.Surface(
        z=Z_mesh,
        x=X_mesh,
        y=Y_mesh,
        colorscale='Viridis',
        opacity=0.7,
        name='Densité (Tunnel)',
        showscale=False,
        contours = {"z": {"show": True, "start": 0, "end": 1, "size": 0.05, "color":"white"}}
    ))

    # Trace 1: Le Nuage de Points (au sol)
    fig.add_trace(go.Scatter3d(
        x=x_data,
        y=y_data,
        z=np.zeros_like(x_data),
        mode='markers',
        marker=dict(size=5, color='red', opacity=0.9, line=dict(width=1, color='darkred')),
        name='Points (Données)'
    ))

    # Trace 2: La Droite de Régression (Crête)
    fig.add_trace(go.Scatter3d(
        x=x_line,
        y=y_line,
        z=z_line,
        mode='lines',
        line=dict(color='black', width=4),
        name='Droite Moyenne (Crête)'
    ))

    fig.update_layout(
        title=f"Régression Linéaire: Vue du 'Tunnel' de Densité",
        scene=dict(
            xaxis_title='X (Variable Explicative)',
            yaxis_title='Y (Variable Cible)',
            zaxis_title='Densité de Probabilité',
            camera=dict(eye=dict(x=1.5, y=1.5, z=0.8))
        ),
        width=900,
        height=700,
        margin=dict(l=0, r=0, b=0, t=50)
    )

    # --- 3. Widgets et Callbacks ---

    b0_slider = FloatSlider(value=beta0_init, min=-10.0, max=10.0, step=0.5, description='Intercept (β0)')
    b1_slider = FloatSlider(value=beta1_init, min=-5.0, max=5.0, step=0.1, description='Pente (β1)')
    sigma_slider = FloatSlider(value=sigma_init, min=0.2, max=5.0, step=0.1, description='Bruit (σ)')

    def update_changes(change):
        beta0 = b0_slider.value
        beta1 = b1_slider.value
        sigma = sigma_slider.value

        # 1. Recalcul des données (Points)
        np.random.seed(42)
        # Le bruit change avec sigma
        noise = np.random.normal(0, sigma, n_points)
        new_y_data = beta0 + beta1 * x_data + noise

        # 2. Recalcul de la Surface
        y_center_start = beta0
        y_center_end = beta0 + beta1 * 10
        # On recalcule l'échelle Y pour garder le tunnel centré et visible
        new_y_min = min(new_y_data.min(), y_center_start, y_center_end) - 3*sigma
        new_y_max = max(new_y_data.max(), y_center_start, y_center_end) + 3*sigma
        new_y_vals = np.linspace(new_y_min, new_y_max, grid_size)

        new_X_mesh, new_Y_mesh = np.meshgrid(x_vals, new_y_vals)
        new_Mu_mesh = beta0 + beta1 * new_X_mesh
        new_Z_mesh = stats.norm.pdf(new_Y_mesh, loc=new_Mu_mesh, scale=sigma)

        # 3. Recalcul de la Droite
        new_z_ridge = stats.norm.pdf(0, loc=0, scale=sigma)
        new_y_line = beta0 + beta1 * x_line
        new_z_line = np.full_like(x_line, new_z_ridge)

        # Mise à jour "en lot" pour éviter les scintillements
        with fig.batch_update():
            # Trace 0: Surface
            fig.data[0].x = new_X_mesh
            fig.data[0].y = new_Y_mesh
            fig.data[0].z = new_Z_mesh

            # Trace 1: Points
            fig.data[1].y = new_y_data
            # x et z ne changent pas (z toujours 0)

            # Trace 2: Droite
            fig.data[2].y = new_y_line
            fig.data[2].z = new_z_line

            fig.layout.title.text = f"Régression Linéaire: y = {beta0:.1f} + {beta1:.1f}x + ε, σ={sigma:.1f}"

    # Observer les changements
    b0_slider.observe(update_changes, names='value')
    b1_slider.observe(update_changes, names='value')
    sigma_slider.observe(update_changes, names='value')

    # Affichage
    display(VBox([
        HBox([b0_slider, b1_slider, sigma_slider]),
        fig
    ]))

# Lancer l'application
interactive_regression_visualization()
